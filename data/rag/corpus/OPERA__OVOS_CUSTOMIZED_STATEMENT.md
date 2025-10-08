# OPERA.OVOS_CUSTOMIZED_STATEMENT

## Columns
- `STMNT_ID` (NUMBER) **NOT NULL** – Sequence Number.
- `RESORT` (VARCHAR2) **NOT NULL** – Property of the account this statement belongs to.
- `ACCOUNT_CODE` (NUMBER) **NOT NULL** – Internal Account number this statement belongs to.
- `FROM_DATE` (DATE) **NOT NULL** – From date of statement.
- `TO_DATE` (DATE) **NOT NULL** – To date of statement.
- `FILE_NAME` (VARCHAR2) – Statement file name.
- `DESCRIPTION` (VARCHAR2) – Stores the file description.
- `BFILE_LOCATOR` (BFILE) – Holds the BFILE locator for the file this record is pointing to.
- `ATTACHMENT` (BLOB) – Stores the binary file contents.
- `ATTACHMENT_LOCATION` (VARCHAR2) **NOT NULL** – Indicates the attachment storage location: BFILE or BLOB.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `STATEMENT_TYPE` (VARCHAR2) **NOT NULL** – The type of statement. Detail(D) or Summary(S)

## Synonyms
- opera (weight 4.789999999999991)