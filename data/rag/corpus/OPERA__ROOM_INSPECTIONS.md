# OPERA.ROOM_INSPECTIONS

## Columns
- `RI_ID` (NUMBER) **NOT NULL** – Room Inspection ID
- `RI_TEMPLATE_ID` (NUMBER) **NOT NULL** – Template id from ri_templates table
- `RI_DATE` (DATE) – Date the inspection was done
- `RI_BY` (NUMBER) – Inspection done by employee
- `ROOM` (VARCHAR2) – Will be filled in If the  inspection is done to a room instead of a location
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RI_TEMPLATE_LOCATION_CODE` (VARCHAR2) – Location to which the room inspection is being done

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_INSPECTIONS.RESORT **constraint** OPERA.SURVEY_TEMPLATE.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTIONS.RI_TEMPLATE_ID **constraint** OPERA.SURVEY_TEMPLATE.SURVEY_TEMPLATE_ID (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.ROOM_INSPECTIONS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RI_ID **constraint** OPERA.ROOM_INSPECTIONS.RI_ID (confidence 0.9)
- OPERA.ROOM_INSPECTIONS.RESORT **constraint** OPERA.LOCATIONS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTIONS.RI_TEMPLATE_LOCATION_CODE **constraint** OPERA.LOCATIONS.LOCATION_CODE (confidence 0.9)