# OPERA.SC_ROOMTYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room Category
- `LABEL` (VARCHAR2) **NOT NULL** – Room Label
- `SHORT_DESCRIPTION` (VARCHAR2) – Short Description
- `LONG_DESCRIPTION` (VARCHAR2) – Long Description
- `ORDER_BY` (NUMBER) – Display Order
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SC_ROOMTYPE_MAPPING.SC_ROOM_CATEGORY **constraint** OPERA.SC_ROOMTYPES.ROOM_CATEGORY (confidence 0.9)
- OPERA.SC_ROOMTYPE_MAPPING.SC_RESORT **constraint** OPERA.SC_ROOMTYPES.RESORT (confidence 0.9)