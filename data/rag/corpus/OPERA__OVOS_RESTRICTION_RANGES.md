# OPERA.OVOS_RESTRICTION_RANGES

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract ID.
- `BEGIN_DATE` (DATE) **NOT NULL** – Restriction Start Date.
- `END_DATE` (DATE) – Restriction Begin Date.
- `MIN_RATE` (NUMBER) – Minimum Rate.
- `MAX_NIGHTS` (NUMBER) – Maximum Nights.
- `USED_NIGHTS` (NUMBER) – Nights used so far.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `PARENT_ID` (NUMBER) – Parent record internal ID.
- `DAY1` (VARCHAR2) – Day the restriction applies (Sunday).
- `DAY2` (VARCHAR2) – Day the restriction applies (Monday).
- `DAY3` (VARCHAR2) – Day the restriction applies (Tuesday).
- `DAY4` (VARCHAR2) – Day the restriction applies (Wednesday).
- `DAY5` (VARCHAR2) – Day the restriction applies (Thursday).
- `DAY6` (VARCHAR2) – Day the restriction applies (Friday).
- `DAY7` (VARCHAR2) – Day the restriction applies (Saturday).
- `OWNER_MAX` (NUMBER) – Maximum accumulation of Owner points allowed
- `AUTH_MAX` (NUMBER) – Maximum accumulation of Authorized User points allowed
- `ADJUSTMENT` (NUMBER) – Adjustment points to apply to Owner/Authorized User total
- `RATE` (NUMBER) – Rate of consumption
- `RESTRICTION_TYPE` (VARCHAR2) **NOT NULL** – MR=Min. Rate, SO=Max. Stay for Owner, SF=Max. Stay for Friends/Family, BO=Blackout period for owner, BF=Blackout period for friends/family.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_RESTRICTION_RANGES.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_RESTRICTION_RANGES.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)