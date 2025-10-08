# OPERA.EXP_DATA_DTL

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Unique Id  Export Data Id
- `EXP_DATA_DTL_ID` (NUMBER) **NOT NULL** – Unique Id
- `EXP_DATA` (VARCHAR2) – Actual Exported Data
- `EXP_UPDATED_DATA` (VARCHAR2) – Updated Export Data
- `CHANGED_YN` (VARCHAR2) – Flag to know Data Changed or not
- `INACTIVE_YN` (VARCHAR2) – Inactive Flag
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `FILE_EXTN` (VARCHAR2) – Extension of the file
- `EXP_DATA_3` (VARCHAR2) – Additional Actual Exported Data 3.
- `EXP_UPDATED_DATA_2` (VARCHAR2) – Updated Additional Exported Data 2.
- `EXP_UPDATED_DATA_3` (VARCHAR2) – Updated Additional Exported Data 3.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `EXP_DATA_2` (VARCHAR2) – Additional Actual Exported Data 2.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_DATA_DTL.EXP_DATA_ID **constraint** OPERA.EXP_DATA_HDR.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_CREDIT_CARD_DETAILS.EXP_DATA_ID **constraint** OPERA.EXP_DATA_DTL.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_CREDIT_CARD_DETAILS.EXP_DATA_DTL_ID **constraint** OPERA.EXP_DATA_DTL.EXP_DATA_DTL_ID (confidence 0.9)