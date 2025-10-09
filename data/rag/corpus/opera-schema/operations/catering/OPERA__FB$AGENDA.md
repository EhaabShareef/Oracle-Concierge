# OPERA.FB$AGENDA

## Columns
- `FBA_ID` (NUMBER) **NOT NULL** – Agenda ID (PK)
- `RESORT` (VARCHAR2) **NOT NULL** – Business Block Property
- `BOOKID` (NUMBER) **NOT NULL** – Business Block ID
- `FBA_NAME` (VARCHAR2) **NOT NULL** – Agenda Name
- `EV_TYPE` (VARCHAR2) **NOT NULL** – Event Type
- `FBA_DATE` (DATE) **NOT NULL** – Agenda Begin Date / Time.
- `FBA_BUDGET` (NUMBER) – Budget Amount for this Event
- `ROOM_TYPE` (VARCHAR2) – Preferred Roomtype
- `ROOM_SETUP` (VARCHAR2) – Preferred Room Setup
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted
- `INSERT_USER` (NUMBER) **NOT NULL** – User that inserted this record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that update this record
- `DOWNLOAD_RESORT` (VARCHAR2)
- `DOWNLOAD_SREP` (NUMBER)
- `DOWNLOAD_DATE` (DATE)
- `UPLOAD_DATE` (DATE)
- `DISCOUNT_PERCENTAGE` (NUMBER) – Discount percentage on the budgeted price.
- `FBA_END_DATE` (DATE) – Agenda End Date / Time.
- `EXTERNAL_FBA_ID` (NUMBER) – External F&B Agenda ID of remote versus central system.
- `QUANTITY` (NUMBER) – Event Quantity
- `ATTENDEES` (NUMBER) – Number of Attendees
- `FBA_DAY` (NUMBER) – Agenda Day ( based on Business Block Date Range)
- `BUDGET_PER_UNIT` (NUMBER) – Budget price per attendee contracted.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FB$AGENDA.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.FB$AGENDA.BOOKID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.FB$AGENDA_NOTES.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)
- OPERA.FB$AGENDA_RESOURCE.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)
- OPERA.FB$AGENDA_REVENUE.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)