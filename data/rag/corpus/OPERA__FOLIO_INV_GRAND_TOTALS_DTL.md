# OPERA.FOLIO_INV_GRAND_TOTALS_DTL

## Columns
- `INV_GRAND_TOTALS_HDR_ID` (NUMBER) **NOT NULL** – Link ID referring back to the header table.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `TOTAL_NAME` (VARCHAR2) **NOT NULL** – Name of the Total Row in proper format.
- `TAX_RATE` (NUMBER) **NOT NULL** – Tax Rate for the total row.
- `TAXABLE_AMOUNT` (NUMBER) **NOT NULL** – Taxable Amount.
- `TAX_AMOUNT` (NUMBER) **NOT NULL** – Tax Amount.
- `MONTHLY_RUNNING_TOTAL` (NUMBER) – Monthly Running Total to help the daily report.
- `YEARLY_RUNNING_TOTAL` (NUMBER) – Yearly Running Total to help the daily report.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `INV_GRAND_TOTALS_YEAR_HDR_ID` (NUMBER) – This field links back to the YEARLY row in the header table. This associates all rows in the detail table to the fiscal year in question.
- `REAL_PERPETUAL_RUNNING_TOTAL` (NUMBER) – Real perpetual running total amount.
- `PERPETUAL_RUNNING_TOTAL` (NUMBER) – Perpetual Running Total to help the daily report.
- `INV_GRAND_TOTALS_DTL_ID` (NUMBER) **NOT NULL** – Oracle Sequence to uniquely identify this row.

## Synonyms
- opera (weight 4.789999999999991)