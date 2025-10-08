# OPERA.FISCAL_NV_HDR

> This table will contain the header records related to Responses from FLIP.

## Columns
- `FISCAL_RESPONSE_ID` (NUMBER) **NOT NULL** – Oracle sequence to identify this header row.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to
- `OPERATION` (VARCHAR2) **NOT NULL** – The Name of the Fiscal Operation e.g. Z REPORT, EOD.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the Fiscal Operation was performed.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the resort
- `CASHIER_ID` (NUMBER) – ID of the Cashier performing this operation.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the Fiscal Operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date on which the record is Updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the Fiscal Operation.

## Synonyms
- opera (weight 4.789999999999991)