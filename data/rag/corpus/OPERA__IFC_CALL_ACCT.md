# OPERA.IFC_CALL_ACCT

## Columns
- `IFC_CTRL_ID` (NUMBER) – Interface control ID (ifc_ctrl.row_id).
- `DIALED_DIGITS` (VARCHAR2) – Dialed digits from vendor.
- `TRUNK_ID` (VARCHAR2) – Trunk ID of the PBX.
- `TIME_ID` (NUMBER) – Internal Time ID used for linking.
- `DAY_ID` (NUMBER) – Internal Day ID used for linking.
- `START_DURATION` (NUMBER) – Starting number of seconds of duration.
- `END_DURATION` (NUMBER) – Ending number of seconds of duration.
- `NUM_OF_UNITS` (NUMBER) – Number of units to be charged.
- `TARIFF` (NUMBER) – Tariff group ID used for cross referencing call accounting.
- `COMMENTS` (VARCHAR2) – Add Comments
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default

## Synonyms
- opera (weight 4.789999999999991)