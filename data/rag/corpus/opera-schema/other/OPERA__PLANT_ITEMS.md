# OPERA.PLANT_ITEMS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `PLANT_ITEM_CODE` (VARCHAR2) **NOT NULL** – Plant asset code.
- `PLANT_ITEM_NAME` (VARCHAR2) **NOT NULL** – Description of the Plant Asset.
- `ACTUAL_YTD` (NUMBER) – Year to date expense spent  on the asset.
- `BUDGET_YTD` (NUMBER) – Year to date expense planned for the  asset.
- `TYPE_CODE` (VARCHAR2) **NOT NULL** – Plant Asset Type.
- `LOCATION_CODE` (VARCHAR2) – Location where the asset exists.
- `ROOM` (VARCHAR2) – If the asset exists in any Guest Room.
- `EXTERNAL_INFO` (VARCHAR2) – Any external info like Model No.,manufacturer info...etc.
- `PM_REQUIRED_YN` (VARCHAR2) – Preventive Maintenance required or not (Y/N).
- `LAST_MAINT_DATE` (DATE) – Date last maintained/serviced.
- `NEXT_MAINT_DUE_DATE` (DATE) – Date scheduled  for next maintenance.
- `LAST_MAINT_TASK` (NUMBER) – Task performed on this asset last.
- `NEXT_MAINT_TASK` (NUMBER) – Task scheduled to be  performed on this asset next.
- `ATTACHMENT_ID` (NUMBER) – Link ID to attached Plant Asset

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PLANT_ITEMS.RESORT **constraint** OPERA.PLANT_ITEM_TYPES.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS.TYPE_CODE **constraint** OPERA.PLANT_ITEM_TYPES.TYPE_CODE (confidence 0.9)
- OPERA.PLANT_ITEMS_ATTACHMENTS.RESORT **constraint** OPERA.PLANT_ITEMS.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS_ATTACHMENTS.PLANT_ITEM_CODE **constraint** OPERA.PLANT_ITEMS.PLANT_ITEM_CODE (confidence 0.9)
- OPERA.PLANT_ITEMS.RESORT **constraint** OPERA.LOCATIONS.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS.LOCATION_CODE **constraint** OPERA.LOCATIONS.LOCATION_CODE (confidence 0.9)