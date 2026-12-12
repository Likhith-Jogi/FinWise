"""Run with python3 -m unittest discover -s .github/finwise."""
from contextlib import redirect_stdout
from io import StringIO
import subprocess
import unittest
from unittest.mock import patch

import review


class RetryTests(unittest.TestCase):
    def setUp(self):
        self.log = StringIO()
        self.enterContext(patch.dict(review.os.environ, RUNNER_TEMP="/tmp"))
        self.enterContext(redirect_stdout(self.log))
        self.enterContext(patch.object(review, "report", lambda line: print(line)))
        self.sleep = self.enterContext(patch.object(review.time, "sleep"))
        self.run = self.enterContext(patch.object(review.subprocess, "run"))
        self.key = "fake-test-value-do-not-print"
        self.timeout = subprocess.TimeoutExpired("gemini", 360, stderr=self.key.encode())
        self.success = subprocess.CompletedProcess([], 0, '{"response":"ok"}', "")

    def tearDown(self):
        self.assertNotIn(self.key, self.log.getvalue())

    def test_timeout_recovery(self):
        self.run.side_effect = [self.timeout, self.success]
        self.assertEqual(review.ask("input", self.key), "ok")
        self.assertEqual(self.run.call_count, 2)
        self.sleep.assert_called_once_with(15)
        self.assertEqual(self.run.call_args.kwargs["timeout"], 360)

    def test_temporary_failure_then_timeout_stops(self):
        self.run.side_effect = [
            subprocess.CompletedProcess([], 1, "", "503 " + self.key), self.timeout]
        with self.assertRaisesRegex(SystemExit, "exceeded the time limit"):
            review.ask("input", self.key)
        self.assertEqual(self.run.call_count, 2)
        self.sleep.assert_called_once()

    def test_permanent_failures_do_not_retry(self):
        for reason in ("API_KEY_INVALID", "RESOURCE_EXHAUSTED", "NOT_FOUND", "unknown"):
            with self.subTest(reason=reason):
                self.run.reset_mock()
                self.run.return_value = subprocess.CompletedProcess([], 1, "", reason + " " + self.key)
                with self.assertRaises(SystemExit) as error:
                    review.ask("input", self.key)
                self.assertNotIn(self.key, str(error.exception))
                self.run.assert_called_once()
                self.sleep.assert_not_called()

    def test_quota_error_before_timeout_stops(self):
        self.run.side_effect = subprocess.TimeoutExpired("gemini", 360, stderr=b"429 quota exceeded")
        with self.assertRaisesRegex(SystemExit, "quota or rate limit"):
            review.ask("input", self.key)
        self.run.assert_called_once()
        self.sleep.assert_not_called()
