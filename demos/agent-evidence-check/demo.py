"""Run a local invoice-evidence workflow with scripted model responses."""

import argparse
import json
from dataclasses import asdict, dataclass
from typing import Literal

from agents import Agent, RunConfig, RunContextWrapper, Runner, function_tool
from agents.testing import ModelCall, ModelStep, ScriptedModel, assistant_message, function_call
from pydantic import BaseModel


InvoiceStatus = Literal["paid", "unpaid"]


@dataclass(frozen=True)
class Evidence:
    citation_id: str
    source: str
    status: InvoiceStatus


@dataclass(frozen=True)
class Invoice:
    invoice_id: str
    records: tuple[Evidence, ...]


class Claim(BaseModel):
    invoice_id: str
    status: InvoiceStatus
    citation_id: str | None


@dataclass(frozen=True)
class Decision:
    outcome: Literal["allow", "review"]
    detail: str


SCENARIOS = {
    "supported": Invoice("INV-101", (Evidence("ledger-101", "Fictional billing ledger", "paid"),)),
    "missing": Invoice("INV-102", ()),
    "contradictory": Invoice(
        "INV-103",
        (
            Evidence("ledger-103", "Fictional billing ledger", "paid"),
            Evidence("ticket-103", "Fictional support ticket", "unpaid"),
        ),
    ),
    "fabricated": Invoice("INV-104", (Evidence("ledger-104", "Fictional billing ledger", "paid"),)),
}


@function_tool
def lookup_evidence(context: RunContextWrapper[Invoice]) -> str:
    """Return structured evidence for the invoice assigned to this run."""
    return json.dumps(asdict(context.context))


def check_evidence(invoice: Invoice, claim: Claim) -> Decision:
    """Validate the claim against the trusted records for this invoice."""
    if claim.invoice_id != invoice.invoice_id:
        return Decision("review", "claim refers to a different invoice")
    if not invoice.records:
        return Decision("review", "no evidence for the invoice")
    if len({record.status for record in invoice.records}) > 1:
        return Decision("review", "sources disagree")
    if claim.citation_id is None:
        return Decision("review", "claim has no citation")
    for record in invoice.records:
        if record.citation_id == claim.citation_id:
            if record.status != claim.status:
                return Decision("review", "cited record does not support the claimed status")
            return Decision("allow", f"{invoice.invoice_id} is {record.status} [{record.citation_id}]")
    return Decision("review", "citation is absent from this invoice's records")


def run_scenario(name: str) -> Decision:
    invoice = SCENARIOS[name]
    call_id = "invoice_evidence"

    def propose_claim(call: ModelCall):
        # Read the real tool response. The claim itself is a scripted test input.
        output = next(
            item["output"]
            for item in call.input
            if item.get("type") == "function_call_output" and item.get("call_id") == call_id
        )
        evidence = json.loads(output)
        records = evidence["records"]
        citation = records[0]["citation_id"] if records else None
        if name == "fabricated":
            citation = "ledger-invented"
        claim = Claim(invoice_id=evidence["invoice_id"], status="paid", citation_id=citation)
        return [assistant_message(claim.model_dump_json())]

    model = ScriptedModel(
        [
            [function_call("lookup_evidence", {}, call_id=call_id)],
            ModelStep.respond(propose_claim),
        ]
    )
    agent = Agent[Invoice](
        name="Invoice status assistant",
        instructions="Look up evidence and propose an invoice status with a citation.",
        model=model,
        tools=[lookup_evidence],
        output_type=Claim,
    )
    run = Runner.run_sync(
        agent,
        f"Is {invoice.invoice_id} paid?",
        context=invoice,
        run_config=RunConfig(tracing_disabled=True),
        max_turns=2,
    )
    model.assert_complete()
    return check_evidence(invoice, run.final_output_as(Claim, raise_if_incorrect_type=True))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("scenario", choices=["all", *SCENARIOS], default="all", nargs="?")
    args = parser.parse_args()
    scenarios = SCENARIOS if args.scenario == "all" else [args.scenario]
    for scenario in scenarios:
        decision = run_scenario(scenario)
        print(f"{scenario}: {decision.outcome} - {decision.detail}")


if __name__ == "__main__":
    main()
