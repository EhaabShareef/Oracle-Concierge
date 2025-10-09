# OPERA.STAY_RECORD_HISTORY

## Columns
- `STAY_RECORD_ID` (NUMBER) **NOT NULL** – Unique identifier populated using sequence STAY_RECORD_HISTORY_SEQNO.
- `EXTERNAL_PROPERTY_CODE` (VARCHAR2) – Property Code for the stay.  This may not be a valid code within OPERA.
- `EXTERNAL_PROPERTY_NAME` (VARCHAR2) – Property Name for the stay. This may not be a valid property within OPERA.
- `PMS_RESV_NO` (VARCHAR2) – Reservation Number for the stay, as provided by the external system.
- `RECORD_TYPE` (VARCHAR2) – Record Type as provided by the external system.
- `ARRIVAL_DATE` (DATE) – Arrival Date of stay.
- `DEPARTURE_DATE` (DATE) – Departure Date of stay.
- `BOOK_DATE` (DATE) – Booking Date of stay.
- `NOSHOW_ROOM_NIGHTS` (NUMBER) – Room Nights in the case of a No Show Reservation.
- `ADULTS` (NUMBER) – Number of Adults .
- `CHILDREN` (NUMBER) – Number of Children.
- `CRS_BOOK_NO` (VARCHAR2) – CRS Booking Number as provided by the external system.
- `ROOM_NUMBER` (VARCHAR2) – Room Number.
- `GUEST_NAME_ID` (NUMBER) **NOT NULL** – Profile ID as identified by OPERA.
- `COMPANY_NAME_ID` (NUMBER) – Company Profile ID attached to the stay.
- `TRAVEL_NAME_ID` (NUMBER) – Travel Agent Profile ID attached to the stay.
- `WHOLESALER_NAME_ID` (NUMBER) – Wholesaler Profile ID.
- `GROUP_NAME_ID` (NUMBER) – Group Profile ID attached to the stay.
- `MISC_NAME_ID` (NUMBER) – Miscellaneous Profile ID as provided by the external system.
- `ALLOTMENT_CODE` (VARCHAR2) – Allotment Code as provided by the external system.
- `PMS_RESV_NAME_ID` (VARCHAR2) – PMS Reservation ID  as provided by the external system.
- `POS_CODE` (VARCHAR2) – Point Of Sale code as provided by the external system.
- `PSEUDO_YN` (VARCHAR2) – Indicates if this stay is for a Pseudo Room Type.
- `RATE_CODE` (VARCHAR2) – Rate Code as provided by the external system.
- `EXTERNAL_SYSTEM_CODE` (VARCHAR2) – Identifies the external system that provided this information.
- `INSERT_DATE` (DATE) – Date this record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `UPDATE_DATE` (DATE) – Date this record was updated.
- `UPDATE_USER` (NUMBER) – User who updated this record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `CANCELLATION_DATE` (DATE) – Cancellation Date.
- `CANCELLED_ROOM_NIGHTS` (NUMBER) – Room Nights in the case of Cancelled Reservation.
- `SHARE_NO` (VARCHAR2) – Share Number as provided by the external system.
- `ROOM_LABEL` (VARCHAR2) – Room Type Label as provided by the external system. This may not be a valid code within OPERA.
- `STAY_RECORD_EXTERNAL_ID` (NUMBER) – Optional Identifier for this Stay Record, if provided by the external system.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAY_RECORD_HISTORY.GUEST_NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)