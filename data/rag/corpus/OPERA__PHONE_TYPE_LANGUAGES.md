# OPERA.PHONE_TYPE_LANGUAGES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `PHONE_TYPE` (VARCHAR2) **NOT NULL** – Profile telephone type code, links to PHONE_TYPES.PHONE_TYPE
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code, links to LANGUAGES.LANGUAGE_CODE.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)