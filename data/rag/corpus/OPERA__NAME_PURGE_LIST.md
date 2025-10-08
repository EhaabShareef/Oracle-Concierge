# OPERA.NAME_PURGE_LIST

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Name Id link to name table.
- `EVALUATION_DUE_DATE` (DATE) **NOT NULL** – Due date when this record will be processed.
- `NO_TIMES_ATTEMPTED` (NUMBER) **NOT NULL** – No of times attempted to purge the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who last updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when the record was last updated.
- `PROCESSING_MESSAGE` (VARCHAR2) – Processing messages.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)