# OPERA.SHIFT_REPORTS

## Columns
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `ATTACHED_MODULE_ID` (NUMBER) **NOT NULL** – Report ID
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted Y/N
- `SHIFT_GROUP_ID` (NUMBER) **NOT NULL** – ID for the shift group

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SHIFT_REPORTS.SHIFT_GROUP_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)
- OPERA.SHIFT_REPORTS.ATTACHED_MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)