# OPERA.TRX_CODE_ARRANGEMENT_DETAILS

## Columns
- `ARRANGEMENT_ID` (NUMBER) **NOT NULL** – Arrangement Id.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `CHILD_ARRANGEMENT_ID` (NUMBER) – Child arrangement id.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `ADD_TRX_YN` (VARCHAR2) – Choice to exceude the transaction code. Not used now.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CODE_ARRANGEMENT_DETAILS.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.TRX_CODE_ARRANGEMENT_DETAILS.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.TRX_CODE_ARRANGEMENT_DETAILS.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)