# Invoice evidence check

A support agent proposes whether an invoice is paid. The app releases that status only when the cited record belongs to the invoice, supports the proposed status, and the invoice's evidence agrees. Missing, conflicting, or fabricated proof goes to review.

The OpenAI Agents SDK's real runner calls a read-only tool for the assigned invoice. Its local scripted model reads the returned records and emits a structured claim. A deterministic check compares that claim with the stored evidence. All records are fictional. The demo uses no API key, makes no provider calls, and disables tracing. It exercises the workflow and its evidence rules with scripted model behavior.

## Run

Requires Python 3.10 or newer.

```sh
cd demos/agent-evidence-check
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -B demo.py
python -B -m unittest -v
```

```text
supported: allow - INV-101 is paid [ledger-101]
missing: review - no evidence for the invoice
contradictory: review - sources disagree
fabricated: review - citation is absent from this invoice's records
```

Pass a scenario name to run just that case, such as `python -B demo.py fabricated`. Review is an ordinary demo outcome. Installation needs package access, and the demo runs locally once installed.

[OpenAI Agents SDK testing documentation](https://openai.github.io/openai-agents-python/testing/)
