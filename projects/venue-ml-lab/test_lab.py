import unittest
from fastapi.testclient import TestClient
from search_api import app, DOCS
from evaluate import evaluate
from drift import compare, sample
client = TestClient(app)

class Tests(unittest.TestCase):
    def test_evidence(self):
        r = client.post('/search',json={'query':'extra chairs'}).json()
        self.assertEqual((r['source'],r['text']),('seating',DOCS['seating']))
    def test_review(self):
        r = client.post('/search',json={'query':'weather forecast'}).json()
        self.assertIsNone(r['source'])
        self.assertGreater(client.get('/metrics').json()['review'],0)
    def test_invalid(self):
        for q in ['  ','X'*401,None]:
            self.assertEqual(client.post('/search',json={'query':q}).status_code,422)
    def test_eval(self):
        self.assertGreater(evaluate(True)['top1'],evaluate(False)['top1'])
        self.assertFalse(evaluate(True)['unsupported_matches'])
    def test_identity(self):
        self.assertEqual(compare([1]*50,[1]*50)['psi'],0)
    def test_shift(self):
        self.assertTrue(compare(sample(1),sample(2,True))['alert'])
        self.assertFalse(compare(sample(1),sample(2))['alert'])
    def test_bad_window(self):
        for x in [[],[-1]*50,[float('nan')]*50,[True]*50]:
            with self.assertRaises(ValueError):
                compare(sample(1),x)
