# OPERA.RESORT_CALENDAR_EVENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EVENT_CODE` (VARCHAR2) **NOT NULL** – Event code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `EVENT_DESC` (VARCHAR2) **NOT NULL** – Description for the event
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `ORMS_EVENT_YN` (VARCHAR2) **NOT NULL**
- `BLACKOUT_YN` (VARCHAR2) **NOT NULL** – Indicates whether an event is a blackout event or not.
- `SHOW_IN_OPERA_YN` (VARCHAR2) – Indicates if the events should be displayed in Opera.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_CALENDAR_EVENT_DATES.RESORT **constraint** OPERA.RESORT_CALENDAR_EVENTS.RESORT (confidence 0.9)
- OPERA.RESORT_CALENDAR_EVENT_DATES.EVENT_CODE **constraint** OPERA.RESORT_CALENDAR_EVENTS.EVENT_CODE (confidence 0.9)