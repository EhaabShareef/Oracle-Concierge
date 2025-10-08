# OPERA.RESORT_CALENDAR_EVENT_DATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `EVENT_DATE` (DATE) **NOT NULL** – Date of the event
- `EVENT_CODE` (VARCHAR2) **NOT NULL** – Event code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_CALENDAR_EVENT_DATES.RESORT **constraint** OPERA.RESORT_CALENDAR_EVENTS.RESORT (confidence 0.9)
- OPERA.RESORT_CALENDAR_EVENT_DATES.EVENT_CODE **constraint** OPERA.RESORT_CALENDAR_EVENTS.EVENT_CODE (confidence 0.9)