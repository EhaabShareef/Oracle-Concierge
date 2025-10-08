# OPERA.NEG_CAT_PKG_COLLECTION

## Columns
- `PKG_COLLECTION_SEQ` (NUMBER) **NOT NULL** – Catering package collection primary key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code of the negotiated catering package collection.
- `NCPC_CODE` (VARCHAR2) **NOT NULL** – Negotiated catering package collection code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INACTIVE_DATE` (DATE) – Date when the collection code was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the negotiated catering package collection.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NEG_CAT_PKG_COLLECTION_DET.PKG_COLLECTION_SEQ **constraint** OPERA.NEG_CAT_PKG_COLLECTION.PKG_COLLECTION_SEQ (confidence 0.9)
- OPERA.NEG_CAT_PKG_COLLECTION$LINK.PKG_COLLECTION_SEQ **constraint** OPERA.NEG_CAT_PKG_COLLECTION.PKG_COLLECTION_SEQ (confidence 0.9)