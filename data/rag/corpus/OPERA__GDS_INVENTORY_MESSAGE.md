# OPERA.GDS_INVENTORY_MESSAGE

## Columns
- `ECHO_TOKEN` (VARCHAR2) **NOT NULL** – token for each message.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – channel code.
- `RESORT` (VARCHAR2) **NOT NULL** – property code.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – chain code.
- `BEGIN_DATE` (DATE) **NOT NULL** – start date.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – room category.
- `PROP_ROOM_AVAIL` (NUMBER) – room available for property.
- `ROOM_AVAIL` (NUMBER) – room available for room category.
- `BLOCK_CODE` (VARCHAR2) – block code.
- `STATUS` (VARCHAR2) – status.
- `ERROR_TEXT` (VARCHAR2) – error_text.
- `SOURCE` (VARCHAR2)
- `RETRY_COUNT` (NUMBER)
- `ERROR_CODE` (VARCHAR2)
- `SUB_CODE` (VARCHAR2)
- `OLD_ECHO_TOKEN` (VARCHAR2)
- `RESEND_YN` (VARCHAR2)
- `INSERT_DATE` (TIMESTAMP(2)) **NOT NULL** – Insert Date.
- `RESEND_COUNT` (NUMBER)
- `BOOKLIMIT_SEQ_ID` (NUMBER) **NOT NULL**
- `GDS_RESORT` (VARCHAR2) – GDS Property.
- `RESYNC_YN` (VARCHAR2) – Indicates if inventory needs to be resynchronized between OPERA and external system.
- `UPDATE_DATE` (TIMESTAMP(2)) **NOT NULL** – update date.
- `BOOKINGLIMIT_TYPE` (VARCHAR2) **NOT NULL** – Possible values: "BL" - Booking Limit and "RTI" - Real Time Inventory.
- `BLOCK_AVAIL` (NUMBER) – rooms available for block code.

## Synonyms
- opera (weight 4.789999999999991)