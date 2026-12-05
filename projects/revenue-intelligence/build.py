import csv,json,sqlite3
from pathlib import Path
ROOT=Path(__file__).parent
MARTS=['monthly','aging','collection_priority','cash_calendar']
def build(as_of='2026-12-01', export=True):
    db=sqlite3.connect(':memory:'); db.row_factory=sqlite3.Row
    for f in ['warehouse.sql','analytics.sql']: db.executescript((ROOT/f).read_text())
    db.execute('UPDATE settings SET as_of=?',(as_of,))
    checks=[dict(r) for r in db.execute('SELECT * FROM quality_checks')]
    assert all(r['violations']==0 for r in checks),checks
    assert not db.execute('PRAGMA foreign_key_check').fetchall()
    result={'as_of':as_of,'checks':checks,'marts':{},'counts':{t:db.execute('SELECT COUNT(*) FROM '+t).fetchone()[0] for t in ['customer','invoice','line','cash']}}
    for m in MARTS:
        rows=[dict(r) for r in db.execute('SELECT * FROM mart_'+m)]
        if export:
            out=ROOT/'exports';out.mkdir(exist_ok=True)
            with (out/(m+'.csv')).open('w',newline='') as f:
                w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
        result['marts'][m]=rows[:20] if m=='collection_priority' else rows
    result['marts']['collection_priority']=[dict(r) for region in ['North','South','East','West'] for r in db.execute('SELECT * FROM mart_collection_priority WHERE region=? LIMIT 10',(region,))]
    result['totals']=dict(db.execute('SELECT SUM(billed) billed,SUM(receipts-refunds) collected,SUM(outstanding) outstanding FROM invoice_fact').fetchone())
    db.close()
    if export:(ROOT/'report.json').write_text(json.dumps(result,separators=(',',':'))+'\n')
    return result
if __name__=='__main__':
    r=build();print(json.dumps({k:v for k,v in r.items() if k!='marts'},indent=2))
