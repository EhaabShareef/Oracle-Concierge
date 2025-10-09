# OPERA.ARI_DETAIL

## Columns
- `ARID_ID` (NUMBER) **NOT NULL** – AR Invoice Detail ID.
- `ARIH_ID` (NUMBER) **NOT NULL** – AR Invoice Header ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `SEQ` (NUMBER) – Sequence Number.
- `DESCRIPTION` (VARCHAR2) – Description.
- `AMOUNT` (NUMBER) – Amount.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ARI_DETAIL.ARIH_ID **constraint** OPERA.ARI_HEADER.ARIH_ID (confidence 0.9)