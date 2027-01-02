"""Verify the trusted Foucault pull request review wiring."""

import unittest
from pathlib import Path


REPOSITORY_ROOT = Path(__file__).resolve().parent.parent
CALLER_WORKFLOW = REPOSITORY_ROOT / ".github" / "workflows" / "security-review-pr.yml"
PROVIDER_CONFIG = REPOSITORY_ROOT / "ci" / "model_providers.json"


class FoucaultReviewWiringTest(unittest.TestCase):
    """Keep model review on trusted default-branch workflow code."""

    def test_caller_uses_pinned_reusable_workflow(self):
        workflow = CALLER_WORKFLOW.read_text(encoding="utf-8")

        self.assertIn("workflow_run", workflow)
        self.assertIn("Immutable Compliance", workflow)
        self.assertIn("listPullRequestsAssociatedWithCommit", workflow)
        self.assertIn(
            "abuzucom/agents-personas/.github/workflows/foucault-security-review.yml@"
            "e66cbfd223eecf1172cb9bcefe9e4f8038acb631",
            workflow,
        )
        self.assertIn("MODEL_API_KEY: ${{ secrets.OLLAMA_API_KEY }}", workflow)
        self.assertNotIn("fork_review: true", workflow)

    def test_provider_profile_pins_reviewed_model(self):
        provider_config = PROVIDER_CONFIG.read_text(encoding="utf-8")

        self.assertIn('"active_provider": "ollama"', provider_config)
        self.assertIn('"model": "kimi-k2.7-code"', provider_config)


if __name__ == "__main__":
    unittest.main()
