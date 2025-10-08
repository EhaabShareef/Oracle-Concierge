# OPERA.DOCUMENT_TYPES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `DOCUMENT_TYPE` (VARCHAR2) **NOT NULL** – Links to NAME_DOCUMENTS.ID_TYPE.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the document type.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHECK_FOR_DUPLICATES_YN` (VARCHAR2) – Check for Duplicates flag.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `DOCUMENT_ROLE` (VARCHAR2) – Possible values are: PASSPORT, DRIVER_LICENSE, VISA, ID, UNKNOWN or NULL.

## Synonyms
- opera (weight 4.789999999999991)