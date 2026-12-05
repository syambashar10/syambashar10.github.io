-- Monetary values are integer cents. Aggregate both one-to-many sides independently.
CREATE TABLE settings(as_of TEXT NOT NULL);
INSERT INTO settings VALUES('2026-12-01');
CREATE VIEW invoice_fact AS
WITH totals AS(SELECT invoice_id,SUM(quantity*unit_cents) gross FROM line GROUP BY invoice_id),
flows AS(SELECT invoice_id,SUM(CASE WHEN kind='receipt' THEN cents ELSE 0 END) receipts,SUM(CASE WHEN kind='refund' THEN cents ELSE 0 END) refunds FROM cash,settings WHERE posted<=as_of GROUP BY invoice_id)
SELECT i.id,i.customer_id,c.region,c.segment,i.issued,i.due,i.status,CASE WHEN i.status='posted' THEN t.gross ELSE 0 END billed,COALESCE(f.receipts,0) receipts,COALESCE(f.refunds,0) refunds,
CASE WHEN i.status='posted' THEN t.gross ELSE 0 END-COALESCE(f.receipts,0)+COALESCE(f.refunds,0) outstanding,CAST(julianday(as_of)-julianday(i.due) AS INTEGER) days_past_due
FROM invoice i JOIN customer c ON c.id=i.customer_id JOIN totals t ON t.invoice_id=i.id LEFT JOIN flows f ON f.invoice_id=i.id CROSS JOIN settings WHERE i.issued<=as_of;
CREATE VIEW mart_monthly AS
WITH m AS(SELECT substr(issued,1,7) month,region,COUNT(*) invoices,SUM(billed) billed,SUM(receipts-refunds) collected,SUM(outstanding) outstanding FROM invoice_fact WHERE status='posted' GROUP BY month,region)
SELECT *,ROUND(100.0*(billed-LAG(billed) OVER(PARTITION BY region ORDER BY month))/NULLIF(LAG(billed) OVER(PARTITION BY region ORDER BY month),0),2) mom_billed_pct FROM m ORDER BY month,region;
CREATE VIEW mart_aging AS SELECT region,CASE WHEN days_past_due<=0 THEN 'Current' WHEN days_past_due<=30 THEN '1-30' WHEN days_past_due<=60 THEN '31-60' WHEN days_past_due<=90 THEN '61-90' ELSE '90+' END bucket,COUNT(*) invoices,SUM(outstanding) outstanding FROM invoice_fact WHERE outstanding>0 GROUP BY region,bucket;
CREATE VIEW mart_collection_priority AS SELECT customer_id,region,segment,SUM(outstanding) outstanding,SUM(CASE WHEN days_past_due>90 THEN outstanding ELSE 0 END) overdue_90,COUNT(*) open_invoices,DENSE_RANK() OVER(ORDER BY SUM(CASE WHEN days_past_due>90 THEN outstanding ELSE 0 END) DESC) priority FROM invoice_fact WHERE outstanding>0 GROUP BY customer_id,region,segment ORDER BY priority,customer_id;
CREATE VIEW mart_cash_calendar AS SELECT substr(posted,1,7) month,c.region,SUM(CASE WHEN kind='receipt' THEN cents ELSE -cents END) net_cash FROM cash f JOIN invoice i ON i.id=f.invoice_id JOIN customer c ON c.id=i.customer_id CROSS JOIN settings WHERE posted<=as_of GROUP BY month,c.region ORDER BY month,c.region;
CREATE VIEW quality_checks AS
SELECT 'invoice grain' name,ABS((SELECT COUNT(*) FROM invoice_fact)-(SELECT COUNT(*) FROM invoice,settings WHERE issued<=as_of)) violations
UNION ALL SELECT 'cash ledger tie-out',ABS((SELECT SUM(receipts-refunds) FROM invoice_fact)-(SELECT SUM(CASE WHEN kind='receipt' THEN cents ELSE -cents END) FROM cash,settings WHERE posted<=as_of))
UNION ALL SELECT 'balance equation',COUNT(*) FROM invoice_fact WHERE billed<>receipts-refunds+outstanding
UNION ALL SELECT 'invalid balance',COUNT(*) FROM invoice_fact WHERE outstanding<0 OR refunds>receipts OR (status='void' AND (billed<>0 OR receipts<>0))
UNION ALL SELECT 'aging ties to balance',ABS((SELECT SUM(outstanding) FROM mart_aging)-(SELECT SUM(outstanding) FROM invoice_fact));
