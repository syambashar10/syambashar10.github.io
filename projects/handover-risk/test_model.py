import json, unittest
from pathlib import Path
from train import simulate, predict
M=json.loads((Path(__file__).parent/'model.json').read_text())
class ModelTests(unittest.TestCase):
    def test_split(self):
        x,y,d=simulate(); self.assertEqual(len(x),24000); self.assertEqual(sum(d<80),16000); self.assertEqual(sum(d>=100),4000)
    def test_risk_monotonic(self):
        a=[5,2,24,0,1,12]; b=[50,2,24,0,1,12]; self.assertGreater(predict(M,b)['risk'],predict(M,a)['risk'])
    def test_invalid(self):
        for x in ([1,2],[-1,2,12,0,1,10],[5,2,12,0.2,1,10],[5,2,float('nan'),0,1,10]):
            with self.assertRaises(ValueError): predict(M,x)
    def test_quality(self):
        m=M['metrics']; self.assertGreater(m['logistic']['roc_auc'],m['shortage_only']['roc_auc']); self.assertGreater(m['top20_capture'],m['baseline_top20_capture']); self.assertEqual(sum(x['n'] for x in m['calibration']),4000)
    def test_repeatable(self):
        x,y,d=simulate(); a,b,c=simulate(); self.assertTrue((x==a).all() and (y==b).all() and (d==c).all())
if __name__=='__main__': unittest.main()
