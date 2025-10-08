# OPERA.DOCUMENT_TEMPLATES

## Columns
- `DOC_ID` (NUMBER) **NOT NULL** – Unique Document ID
- `DOCUMENT_NAME` (VARCHAR2) **NOT NULL** – The file name of the document.
- `DESCRIPTION` (VARCHAR2) – Description of the purpose of the document.
- `DOCUMENT_BLOB` (BLOB) – Binary content of the document stored in the table.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `DEFAULT_YN` (VARCHAR2) – Identifies the default Document Tag.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DOCUMENT_TAG` (VARCHAR2) **NOT NULL** – Identifies a document like BLANK_DOC.

## Synonyms
- opera (weight 4.789999999999991)