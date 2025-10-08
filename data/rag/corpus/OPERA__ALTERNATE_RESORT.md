# OPERA.ALTERNATE_RESORT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ALTERNATE_RESORT` (VARCHAR2) **NOT NULL** – The alternate resort for this property.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `DISTANCE` (NUMBER) – The distance to the alternate property.
- `DISTANCE_TYPE` (VARCHAR2) – The distance type to the alternate (I.E: Kilometers, Miles, Yards)
- `DRIVING_TIME` (VARCHAR2) – The driving time to the alternate.
- `DIRECTION` (VARCHAR2) – The direction from the given property to the alternate property.
- `COMMENTS` (VARCHAR2) – Any comments regarding this property as it pertains to its status as an alternate.
- `ORDER_BY` (NUMBER) – The order in which alternate resorts will be shown.
- `CROSS_BOOKING_YN` (VARCHAR2)
- `CROSS_POSTING_YN` (VARCHAR2)
- `CROSS_BLOCKING_YN` (VARCHAR2)
- `ALTERNATE_YN` (VARCHAR2)
- `CROSS_REPORTING_YN` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALTERNATE_RESORT.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)