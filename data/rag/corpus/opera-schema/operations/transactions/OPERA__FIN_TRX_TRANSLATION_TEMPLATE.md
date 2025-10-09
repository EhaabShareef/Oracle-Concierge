# OPERA.FIN_TRX_TRANSLATION_TEMPLATE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `TRANSLATED_COLUMN` (VARCHAR2) – The name of the translated column.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement ID.
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `FIN_DESC_ID` (NUMBER) **NOT NULL** – Unique number generated to identify the entry.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FIN_TRX_TRANSLATION_TEMPLATE.CHAIN_CODE **constraint** OPERA.TRX$_CODES_TEMPLATE.CHAIN_CODE (confidence 0.9)
- OPERA.FIN_TRX_TRANSLATION_TEMPLATE.TRX_CODE **constraint** OPERA.TRX$_CODES_TEMPLATE.TRX_CODE (confidence 0.9)