# OPERA.LM_BOOKED_ACTIVITY

## Columns
- `BOOKED_ACT_ID` (NUMBER) **NOT NULL** – Booked Activity Type.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID.
- `NAME_ID` (NUMBER) – Guest Profile ID.
- `ACT_CODE` (VARCHAR2) **NOT NULL** – Activity Code.
- `STATUS` (VARCHAR2) **NOT NULL** – Status
- `PRICE` (NUMBER) **NOT NULL** – Price of the Booked Activity.
- `TRX_NO` (NUMBER) – Financial Transaction ID.
- `CANCEL_DATE` (DATE)
- `NO_OF_PEOPLE` (NUMBER)
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `PRICE_CODE` (VARCHAR2) – Price Code used for this Booked Activity.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LM_BOOKED_ELEMENTS.RESORT **constraint** OPERA.LM_BOOKED_ACTIVITY.RESORT (confidence 0.9)
- OPERA.LM_BOOKED_ELEMENTS.BOOKED_ACT_ID **constraint** OPERA.LM_BOOKED_ACTIVITY.BOOKED_ACT_ID (confidence 0.9)