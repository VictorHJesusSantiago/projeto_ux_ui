from pathlib import Path
import re
import unittest


ROOT = Path(__file__).parents[1]


class StaticSiteContractTests(unittest.TestCase):
    def test_entrypoint_has_accessible_document_contract(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertRegex(html, re.compile(r"<!doctype html>", re.IGNORECASE))
        self.assertRegex(html, r'<html[^>]+lang=["\']pt')
        self.assertRegex(html, r"<title>[^<]+</title>")

    def test_accessibility_assistant_declares_a_labelled_dialog(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertRegex(
            html,
            r'<dialog[^>]+id="modal-assistente"[^>]+aria-labelledby="modal-title"',
        )
        self.assertRegex(html, r'<h3 id="modal-title">[^<]+</h3>')


if __name__ == "__main__":
    unittest.main()
