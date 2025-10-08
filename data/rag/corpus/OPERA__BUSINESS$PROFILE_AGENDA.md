# OPERA.BUSINESS$PROFILE_AGENDA

## Columns
- `AGENDA_ID` (NUMBER) **NOT NULL** – Agenda ID (PK).
- `PROFILE_ID` (NUMBER) **NOT NULL** – Business Block ID.
- `AGENDA_NAME` (VARCHAR2) **NOT NULL** – Agenda Name.
- `EV_TYPE` (VARCHAR2) **NOT NULL** – Event Type.
- `QUANTITY` (NUMBER) – Event Quantity.
- `ATTENDEES` (NUMBER) – Number of Attendees.
- `FBA_BUDGET` (NUMBER) – Budget Amount for this Event.
- `BUDGET_PER_UNIT` (NUMBER) – Budget price per attendee contracted.
- `ROOM_TYPE` (VARCHAR2) – Preferred Roomtype.
- `ROOM_SETUP` (VARCHAR2) – Preferred Room Setup.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that inserted this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that update this record.
- `START_TIME` (DATE) – Default Event Start Time.
- `END_TIME` (DATE) – Default Event End Time.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `AGENDA_DAY` (NUMBER) – Agenda Day ( based on Business Block Date Range).
- `DISCOUNT_PERCENTAGE` (NUMBER) – Discount percentage on the budgeted price.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BUSINESS$PROFILE_AGENDA.PROFILE_ID **constraint** OPERA.BUSINESS$PROFILE.PROFILE_ID (confidence 0.9)