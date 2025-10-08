# OPERA.GDS_RATE_UPDATE_QUEUE_EXTERNAL

> GDS Rate update queue for external rate and room codes

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort to be updated
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Gds Host to be updated
- `GDS_RATE_CODE` (VARCHAR2) **NOT NULL** – External GDS rate code to survey
- `BEGIN_DATE` (DATE) **NOT NULL** – Beginning date for the rate/room to survey
- `END_DATE` (DATE) **NOT NULL** – Ending date for the rate/room to survey
- `INSERT_DATE` (TIMESTAMP(2)) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `ECHO_TOKEN` (VARCHAR2) **NOT NULL** – Unique message id.
- `STATUS` (VARCHAR2) – Status.
- `ERROR_MESSAGE` (VARCHAR2) – Error text.
- `RETRY_COUNT` (NUMBER)
- `ERROR_CODE` (VARCHAR2)
- `SUB_CODE` (VARCHAR2)
- `OLD_ECHO_TOKEN` (VARCHAR2)
- `RESEND_YN` (VARCHAR2)
- `RESEND_COUNT` (NUMBER)
- `UPDATE_DATE` (TIMESTAMP(2)) **NOT NULL** – update date.
- `ACTION_TYPE` (VARCHAR2) – action type for rate set ( D-delete, U-Update,N-New).
- `RATE_TIER` (NUMBER) **NOT NULL** – Rate tier.
- `GDS_RESORT` (VARCHAR2) – GDS Property to be updated.
- `GDS_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – External GDS room category to survey

## Synonyms
- opera (weight 4.789999999999991)