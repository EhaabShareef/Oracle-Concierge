# OPERA.LOCATIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `L_ACC_SCORE` (NUMBER) – Acceptance score of this location
- `LOCATION_CODE` (VARCHAR2) **NOT NULL** – Location code (forms PK along wirh resort)
- `ACTIVE_YN` (VARCHAR2) – Whether this location is active or not
- `PRIORITY_CODE` (VARCHAR2) – Priorty code associated with this location
- `USED_IN_APP` (VARCHAR2) **NOT NULL** – Location used in QMS,PMS,SC,OSA.
- `GUEST_ROOM_YN` (VARCHAR2) – Whether this location is a a guest room or not
- `APPLICABLE_TO_SNC_YN` (VARCHAR2) – Applicable to Sales & Catering or not
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Location description
- `APPLICABLE_TO_PM_YN` (VARCHAR2) – Whether this location is applicatioble to Preventive Maintenance or not

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LOCATIONS.RESORT **constraint** OPERA.PRIORITIES.RESORT (confidence 0.9)
- OPERA.LOCATIONS.PRIORITY_CODE **constraint** OPERA.PRIORITIES.PRIORITY_CODE (confidence 0.9)
- OPERA.ROOM_INSPECTIONS.RESORT **constraint** OPERA.LOCATIONS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTIONS.RI_TEMPLATE_LOCATION_CODE **constraint** OPERA.LOCATIONS.LOCATION_CODE (confidence 0.9)
- OPERA.PLANT_ITEMS.RESORT **constraint** OPERA.LOCATIONS.RESORT (confidence 0.9)
- OPERA.PLANT_ITEMS.LOCATION_CODE **constraint** OPERA.LOCATIONS.LOCATION_CODE (confidence 0.9)
- OPERA.WORK_ORDERS.RESORT **constraint** OPERA.LOCATIONS.RESORT (confidence 0.9)
- OPERA.WORK_ORDERS.LOCATION_CODE **constraint** OPERA.LOCATIONS.LOCATION_CODE (confidence 0.9)