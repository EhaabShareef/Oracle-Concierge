# OPERA.TRACKIT_ITEMS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TRACKIT_ID` (NUMBER) **NOT NULL** – Unique Trackit ID.
- `RESV_NAME_ID` (NUMBER) – Reservation ID if attached to a reservation.
- `GUEST_NAME_ID` (NUMBER) – Guest Name ID if attached to a profile.
- `TICKET_NO` (VARCHAR2) – Ticket Number.
- `STATUS` (VARCHAR2) – Internal Status.
- `BUSINESS_DATE_CREATED` (DATE) – Business date the item was created.
- `BUSINESS_DATE_RESOLVED` (DATE) – Business date the item was resolved.
- `RESOLVED_USER` (NUMBER) – User ID who resolved the item.
- `DESCRIPTION` (VARCHAR2) – Description of the item.
- `LOCATION` (VARCHAR2) – Location of the item.
- `ACTION` (VARCHAR2) – Action code for the item.
- `TRACKIT_TYPE` (VARCHAR2) – Trackit type.
- `MSGID` (NUMBER) – Message ID of the message used.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `EXTERNAL_ID` (VARCHAR2) – Reference ID from external trackit system.
- `ASSIGNED_TO` (NUMBER) – Identifies the user ID assigned to this trackit item, used in OPERA 9.
- `TI_GROUP` (VARCHAR2) **NOT NULL** – Trackit Group.
- `FOLLOW_UP` (DATE) – Follow up date.
- `REFERENCE_NO` (VARCHAR2) – Reference number.
- `QUANTITY` (NUMBER) – Quantity of the trackit types attached to the item.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRACKIT_ITEMS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.TRACKIT_ITEMS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.TRACKIT_ITEMS.GUEST_NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)