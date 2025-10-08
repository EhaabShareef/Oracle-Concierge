# OPERA.EMAIL_ATTACHMENT

## Columns
- `EMAIL_ID` (NUMBER) **NOT NULL** – Link to EMIAL_JOURNAL table.
- `ATTACHMENT` (BLOB) – Stores the binary file contents.
- `ATTACH_ID` (NUMBER) **NOT NULL** – Sequence Number.
- `DESCRIPTION` (VARCHAR2) – Stores the file description.
- `BFILE_LOCATOR` (BFILE) – Holds the BFILE locator for the file this record is pointing to.
- `ATTACHMENT_LOCATION` (VARCHAR2) – Indicates the attachment storage location: BFILE or BLOB.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `FILE_NAME` (VARCHAR2) – Attachment File Name.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMAIL_ATTACHMENT.EMAIL_ID **constraint** OPERA.EMAIL_JOURNAL.EMAIL_SEQNO (confidence 0.9)