# OPERA.FIN_TRX_TRANSLATION

## Columns
- `FIN_DESC_ID` (NUMBER) **NOT NULL** – Unique number generated to identify the entry.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `TRANSLATED_COLUMN` (VARCHAR2) – The name of the translated column.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement id.
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FIN_TRX_TRANSLATION.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.FIN_TRX_TRANSLATION.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.FIN_TRX_TRANSLATION.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.FIN_TRX_TRANSLATION.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)