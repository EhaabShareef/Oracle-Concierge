# OPERA.TRX$_CODES_BUDGET

## Columns
- `TC_BUDGET_ID` (NUMBER) **NOT NULL** – Number to identify the entry.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `TC_GROUP` (VARCHAR2) – Group Name.
- `TC_SUB_GROUP` (VARCHAR2) – Sub Group Name.
- `BEGIN_DATE` (DATE) – Begin Date for calculations for the transaction code.
- `END_DATE` (DATE) – End Date for calculations for the transaction code.
- `BUDGET_AMT` (NUMBER) – Amount.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX$_CODES_BUDGET.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.TRX$_CODES_BUDGET.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)