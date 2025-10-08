# OPERA.EVENT$TYPES

## Columns
- `EVENT_TYPE` (VARCHAR2) **NOT NULL** – Event Type Code
- `DESCRIPTION` (VARCHAR2) – Event Type Description
- `ORDER_BY` (NUMBER) – To support higher Order Sequence numbers, altering column ORDER_BY from NUMBER(2) to NUMBER to remove the precision
- `START_TIME` (DATE) – Default StartTime
- `END_TIME` (DATE) – Default End Time
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `MEAL_TYPE` (VARCHAR2) – Meal Type Code
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `COVERABLE_YN` (VARCHAR2) – Indicates if Event Type is coverable.
- `WEB_BOOKING_YN` (VARCHAR2) – Defines if web booking is allowed.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$TYPES_TRANSLATION.EVENT_TYPE **constraint** OPERA.EVENT$TYPES.EVENT_TYPE (confidence 0.9)
- OPERA.EVENT$TYPES_TRANSLATION.CHAIN_CODE **constraint** OPERA.EVENT$TYPES.CHAIN_CODE (confidence 0.9)