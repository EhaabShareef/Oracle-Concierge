# OPERABLOB.EMAIL_STORAGE

## Columns
- `EMAIL_ATTACHMENT_ID` (NUMBER) **NOT NULL** – Email Attachment ID for external emails.
- `BLOB_ITEM` (BLOB) – Blob Email Attachment for external emails.
- `RECEIVED_DATE` (DATE) – The received date of the email attachment.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)