# OPERA.NEG_CAT_PKG_COLLECTION$LINK

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID to which the negotiated catering package is linked.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `PKG_COLLECTION_SEQ` (NUMBER) **NOT NULL** – Catering package collection primary key.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NEG_CAT_PKG_COLLECTION$LINK.PKG_COLLECTION_SEQ **constraint** OPERA.NEG_CAT_PKG_COLLECTION.PKG_COLLECTION_SEQ (confidence 0.9)