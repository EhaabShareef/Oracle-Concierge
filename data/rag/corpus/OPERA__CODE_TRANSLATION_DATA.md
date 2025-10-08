# OPERA.CODE_TRANSLATION_DATA

## Columns
- `FIELD_NAME` (VARCHAR2) **NOT NULL** – Possible values: COUNTRY & STATE
- `SOURCE_LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – ISO Language Code for source language.
- `SOURCE_VALUE` (VARCHAR2) **NOT NULL** – Value in source language.
- `TARGET_LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – ISO Language Code for target language.
- `TARGET_VALUE` (VARCHAR2) **NOT NULL** – Value in target language.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)