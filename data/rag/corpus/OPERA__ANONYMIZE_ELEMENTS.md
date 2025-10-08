# OPERA.ANONYMIZE_ELEMENTS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `ELEMENT` (VARCHAR2) **NOT NULL** – Element to be anonymized.
- `DESCRIPTION` (VARCHAR2) – Description of the element.
- `FORMAT_LOV_VALUES` (VARCHAR2) – Stores a SQL statement used for Anonymize Format List of Values during run time.
- `ANONYMIZE_YN` (VARCHAR2) – Indicates if the element should be anonymized.
- `ANONYMIZE_FORMAT` (VARCHAR2) – Format of anonymization.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was last modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last modified this record.

## Synonyms
- opera (weight 4.789999999999991)