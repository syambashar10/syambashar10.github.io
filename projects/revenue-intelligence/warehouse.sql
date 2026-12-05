PRAGMA foreign_keys=ON;
CREATE TABLE customer(id INTEGER PRIMARY KEY,region TEXT NOT NULL,segment TEXT NOT NULL);
CREATE TABLE invoice(id INTEGER PRIMARY KEY,customer_id INTEGER NOT NULL REFERENCES customer(id),issued TEXT NOT NULL,due TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN('posted','void')),CHECK(due>=issued));
CREATE TABLE line(invoice_id INTEGER REFERENCES invoice(id),line_no INTEGER,quantity INTEGER NOT NULL CHECK(quantity>0),unit_cents INTEGER NOT NULL CHECK(unit_cents>=0),PRIMARY KEY(invoice_id,line_no));
CREATE TABLE cash(id INTEGER PRIMARY KEY,invoice_id INTEGER NOT NULL REFERENCES invoice(id),posted TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN('receipt','refund')),cents INTEGER NOT NULL CHECK(cents>0));
CREATE INDEX cash_invoice_date ON cash(invoice_id,posted);
CREATE INDEX invoice_customer_date ON invoice(customer_id,issued);
WITH RECURSIVE n(i) AS(SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<900)
INSERT INTO customer SELECT i,CASE i%4 WHEN 0 THEN 'North' WHEN 1 THEN 'South' WHEN 2 THEN 'East' ELSE 'West' END,CASE i%3 WHEN 0 THEN 'Enterprise' WHEN 1 THEN 'SMB' ELSE 'Retail' END FROM n;
WITH RECURSIVE n(i) AS(SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<12000)
INSERT INTO invoice SELECT i,1+(i*37)%900,date('2025-01-01',printf('+%d days',(i*17)%700)),date('2025-01-01',printf('+%d days',(i*17)%700+30)),CASE WHEN i%31=0 THEN 'void' ELSE 'posted' END FROM n;
INSERT INTO line SELECT id,1,1+id%4,10000+(id*79)%90000 FROM invoice;
INSERT INTO line SELECT id,2,1+id%3,2500+(id*17)%10000 FROM invoice WHERE id%3=0;
WITH totals AS(SELECT invoice_id,SUM(quantity*unit_cents) gross FROM line GROUP BY invoice_id)
INSERT INTO cash SELECT id*10,id,date(issued,printf('+%d days',5+id%70)),'receipt',CASE WHEN id%5=0 THEN gross/2 ELSE gross END FROM invoice JOIN totals ON invoice_id=id WHERE status='posted' AND id%13<>0;
INSERT INTO cash SELECT id*10+1,id,date(issued,printf('+%d days',75+id%15)),'refund',1000 FROM invoice WHERE status='posted' AND id%13<>0 AND id%17=0;
