# OPERA.OVOS_HOLD_HISTORY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property that this record belongs to.
- `TRX_NO` (NUMBER) **NOT NULL** – Transaction Number - Corresponds to a transaction in financial transactions table.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date that record was inserted.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of transaction. H if on hold, U if hold has been removed.
- `REASON` (VARCHAR2) **NOT NULL** – Reason for placing transaction on hold or removing hold.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)