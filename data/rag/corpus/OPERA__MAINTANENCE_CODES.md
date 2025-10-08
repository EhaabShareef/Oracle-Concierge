# OPERA.MAINTANENCE_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MAINTENANCE_CODE` (VARCHAR2) **NOT NULL** – Code for the maintenance reason
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the maintenance reason
- `DISPLAY_SEQ` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_MAINTENANCE.RESORT **constraint** OPERA.MAINTANENCE_CODES.RESORT (confidence 0.9)
- OPERA.ROOM_MAINTENANCE.MAINTENANCE_CODE **constraint** OPERA.MAINTANENCE_CODES.MAINTENANCE_CODE (confidence 0.9)