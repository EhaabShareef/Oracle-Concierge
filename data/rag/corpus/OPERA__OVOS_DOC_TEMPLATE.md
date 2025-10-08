# OPERA.OVOS_DOC_TEMPLATE

## Columns
- `DOC_TYPE` (VARCHAR2) **NOT NULL** – Document Type.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Document Description.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INACTIVE_DATE` (DATE) – Date when this record was inactivated.

## Synonyms
- opera (weight 4.789999999999991)