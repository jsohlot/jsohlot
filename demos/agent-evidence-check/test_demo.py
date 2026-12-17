import unittest

from demo import Claim, Decision, SCENARIOS, check_evidence, run_scenario


class EvidenceWorkflowTests(unittest.TestCase):
    def test_supported_citation_is_allowed(self):
        self.assertEqual(run_scenario("supported"), Decision("allow", "INV-101 is paid [ledger-101]"))

    def test_missing_evidence_goes_to_review(self):
        self.assertEqual(run_scenario("missing"), Decision("review", "no evidence for the invoice"))

    def test_conflicting_sources_go_to_review(self):
        self.assertEqual(run_scenario("contradictory"), Decision("review", "sources disagree"))

    def test_fabricated_citation_goes_to_review(self):
        self.assertEqual(
            run_scenario("fabricated"),
            Decision("review", "citation is absent from this invoice's records"),
        )

    def test_real_citation_cannot_support_the_wrong_status(self):
        claim = Claim(invoice_id="INV-101", status="unpaid", citation_id="ledger-101")
        self.assertEqual(
            check_evidence(SCENARIOS["supported"], claim),
            Decision("review", "cited record does not support the claimed status"),
        )

    def test_real_citation_cannot_support_a_different_invoice(self):
        claim = Claim(invoice_id="INV-102", status="paid", citation_id="ledger-101")
        self.assertEqual(
            check_evidence(SCENARIOS["supported"], claim),
            Decision("review", "claim refers to a different invoice"),
        )

    def test_claim_requires_a_citation_even_when_evidence_exists(self):
        claim = Claim(invoice_id="INV-101", status="paid", citation_id=None)
        self.assertEqual(
            check_evidence(SCENARIOS["supported"], claim),
            Decision("review", "claim has no citation"),
        )
