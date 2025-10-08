# OPERA.HSK_RS_ACTION

## Columns
- `ID` (NUMBER) **NOT NULL** – sequence number
- `RESORT` (VARCHAR2) **NOT NULL** – resort
- `ATTENDANT_ID` (VARCHAR2) **NOT NULL** – id of housekeeper dialing task
- `ROOM` (VARCHAR2) **NOT NULL** – room
- `ROOM_CATEGORY` (VARCHAR2) – the room category this room belongs to
- `BUSINESS_DATE` (DATE) **NOT NULL** – business date
- `TIME_IN` (DATE) **NOT NULL** – time when housekeeper started the task
- `TIME_OUT` (DATE) – time when housekeeper completed the task
- `HSK_STATUS` (VARCHAR2) – housekeeping status, Vacant(VAC), Occupied(OCC)
- `INSERT_USER` (NUMBER) **NOT NULL** – the user that inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – the date the record was inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – the user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – the date the record was modified
- `TASK_SHEET_NO` (NUMBER) – task sheet associated with this room on business_date
- `MOST_RECENT_YN` (VARCHAR2) – record is most recent change for this room on business_date
- `ALLOTMENT_HEADER_ID` (NUMBER) – Internal Id of block the inhouse guest belongs to.
- `START_ROOM_STATUS` (VARCHAR2) – Room Status at the beginning of the task.
- `END_ROOM_STATUS` (VARCHAR2) – Room Status on completion.
- `TASK_SEQ_NO` (NUMBER) – Task sheet link number.
- `FO_STATUS` (VARCHAR2) – Front Office Status of the room, i.e.: Vacant or Occupied.
- `RESV_NAME_ID` (NUMBER) – Primary Reservation ID for the reservation in the room.
- `NAME_ID` (NUMBER) – Primary Name ID of the guest in the room.
- `VIP_CODE` (VARCHAR2) – VIP Code of the primary guest.
- `TASK_CODE` (VARCHAR2) – Task Code of the task performed.
- `TYPE` (VARCHAR2) – Type of Task, eg: BREAK, TASK, etc.
- `ALLOTTED_MINUTES` (NUMBER) – The time allotted for completing this task for this room.
- `RATE_CODE` (VARCHAR2) – Rate Code of the reservation.
- `MARKET_CODE` (VARCHAR2) – Market Code of the reservation.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership Type of the primary guest.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership Level of the primary guest.
- `ROOM_STATUS` (VARCHAR2) – rooms status dialed in by housekeeper, Inspected(IP), Clean(CL), Dirty(DI), Pickup(PU)

## Synonyms
- opera (weight 4.789999999999991)