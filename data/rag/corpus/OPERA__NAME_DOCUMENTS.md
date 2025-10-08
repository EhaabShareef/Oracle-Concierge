# OPERA.NAME_DOCUMENTS

## Columns
- `DOCUMENT_ID` (NUMBER) **NOT NULL** – Unique ID for this table.
- `NAME_ID` (NUMBER) **NOT NULL** – The profile ID reference who owns this document.
- `ID_TYPE` (VARCHAR2) **NOT NULL** – Identification type, e.g: PASSPORT, DRIVING LICENSE, etc.
- `ID_NUMBER` (VARCHAR2) **NOT NULL** – Encrypted identification number.
- `ID_DATE` (DATE) – Identification Issued date.
- `ID_PLACE` (VARCHAR2) – The place where the ID was issued.
- `ID_COUNTRY` (VARCHAR2) – The country where the ID was issued
- `ID_DOCUMENT_ATTACH_ID` (NUMBER) – Store the ID value of linked_attachments.attach_id pointing to the physical table column that stores the scanned document.
- `PRIMARY_YN` (VARCHAR2) – Indicates if this record is the primary one for the ID type.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `S_ID_NUMBER` (VARCHAR2) – Internal indexed field to search for ID_NUMBER.
- `INACTIVE_DATE` (DATE) – Date this record was inactivated.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `ID_EXPIRATION_DATE` (DATE) – Expiration date of the ID document.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to, can be "_GLOBAL".

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME_DOCUMENTS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)