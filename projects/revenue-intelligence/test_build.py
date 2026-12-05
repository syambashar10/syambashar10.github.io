import unittest
from build import build
class WarehouseTests(unittest.TestCase):
    def test_counts(self):
        r=build(export=False);self.assertEqual(r['counts']['invoice'],12000);self.assertEqual(r['counts']['customer'],900)
    def test_reconcile(self):
        r=build(export=False);t=r['totals'];self.assertEqual(t['billed'],t['collected']+t['outstanding']);self.assertTrue(all(x['violations']==0 for x in r['checks']))
    def test_asof(self):
        a=build('2025-12-01',False);b=build(export=False);self.assertLess(a['totals']['billed'],b['totals']['billed'])
    def test_region_totals(self):
        r=build(export=False);self.assertEqual(sum(x['outstanding'] for x in r['marts']['monthly']),r['totals']['outstanding'])
    def test_calendar(self):
        r=build(export=False);self.assertEqual(sum(x['net_cash'] for x in r['marts']['cash_calendar']),r['totals']['collected'])
if __name__=='__main__':unittest.main()
