# OPERA.IFC_UNIT_CHARGE

## Columns
- `IFC_CTRL_ID` (NUMBER) – Interface control ID (ifc_ctrl.row_id).
- `TRUNK_ID` (VARCHAR2) – Trunk ID of the PBX.
- `LINE_TYPE` (VARCHAR2) – Line Types setup in ifc_room.
- `VIP_CODE` (VARCHAR2) – Guest Vip Code.
- `START_UNIT` (NUMBER) – Starting number of units for the unit range.
- `END_UNIT` (NUMBER) – Ending number of units for the unit range.
- `PRICE_PER_UNIT` (NUMBER) – Amount charged per unit.
- `TARIFF` (NUMBER) – Tariff group id used for cross referencing call accounting.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default

## Synonyms
- opera (weight 4.789999999999991)