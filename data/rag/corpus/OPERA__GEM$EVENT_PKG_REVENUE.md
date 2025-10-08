# OPERA.GEM$EVENT_PKG_REVENUE

## Columns
- `EVENT_ID` (NUMBER) **NOT NULL** – Event ID
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOOK_ID` (NUMBER) **NOT NULL** – Business Block ID
- `PKG_ID` (NUMBER) **NOT NULL** – Package ID
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `ORDER_BY` (NUMBER) – Sorting Order
- `ATTENDEES` (NUMBER) – Attendees
- `ACTUAL_ATTENDEES` (NUMBER) – Actual Attendees
- `GUARANTEED` (NUMBER) – Guranteed Number of Attendees
- `FORECAST_REVENUE` (NUMBER) – Forecasted Revenue
- `EXPECTED_REVENUE` (NUMBER) – Expected Revenue
- `EXPECTED_COST` (NUMBER) – Expected Cost
- `INSERT_DATE` (DATE) – The date the record was created
- `INSERT_USER` (NUMBER) – The user that created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$EVENT_PKG_REVENUE.EVENT_ID **constraint** OPERA.GEM$EVENT.EVENT_ID (confidence 0.9)
- OPERA.GEM$EVENT_PKG_REVENUE.PKG_ID **constraint** OPERA.GEM$EVENT_PKG.PKG_ID (confidence 0.9)