# OPERA.GDS_AVAIL_UPD_MESSAGE

## Columns
- `ECHO_TOKEN` (VARCHAR2) **NOT NULL** – token for each message.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – channel code.
- `RESORT` (VARCHAR2) **NOT NULL** – property code.
- `BEGIN_DATE` (DATE) **NOT NULL** – start date.
- `END_DATE` (DATE) **NOT NULL** – end date.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – rate code.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – room category.
- `STATUS` (VARCHAR2) – status.
- `ERROR_TEXT` (VARCHAR2) – error_text.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL**
- `RESTRICTION_TYPE` (VARCHAR2) **NOT NULL**
- `LOS` (NUMBER)
- `LOS_DAYS` (VARCHAR2)
- `RETRY_COUNT` (NUMBER)
- `ERROR_CODE` (VARCHAR2)
- `SUB_CODE` (VARCHAR2)
- `OLD_ECHO_TOKEN` (VARCHAR2)
- `RESEND_YN` (VARCHAR2)
- `RESEND_COUNT` (NUMBER)
- `AVH_REQUEST_ID` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (TIMESTAMP(2)) **NOT NULL** – update date.
- `ALLOTMENT_CODE` (VARCHAR2) – block code value for which ARI message is sent.
- `RATE_TIER` (NUMBER) – Rate tier.
- `GDS_RESORT` (VARCHAR2) – GDS Resort Name.
- `INSERT_DATE` (TIMESTAMP(2)) **NOT NULL** – Insert Date.

## Synonyms
- opera (weight 4.789999999999991)