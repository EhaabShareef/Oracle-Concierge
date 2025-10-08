# OPERA.NEG_CAT_PKG_COLLECTION_DET

## Columns
- `PKG_COLLECTION_SEQ` (NUMBER) **NOT NULL** – Catering package collection primary key.
- `PKG_ID` (NUMBER) **NOT NULL** – Catering package ID.
- `SELL_BEGIN_DATE` (DATE) **NOT NULL** – Date from which the package code is valid to be sold.
- `SELL_END_DATE` (DATE) – Date to which the package code is valid to be sold.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NEG_CAT_PKG_COLLECTION_DET.PKG_ID **constraint** OPERA.SC$PACKAGE.PKG_ID (confidence 0.9)
- OPERA.NEG_CAT_PKG_COLLECTION_DET.PKG_COLLECTION_SEQ **constraint** OPERA.NEG_CAT_PKG_COLLECTION.PKG_COLLECTION_SEQ (confidence 0.9)