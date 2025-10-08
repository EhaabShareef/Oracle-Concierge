# OPERA.GDS_CONV_ERROR_CODES

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `ERROR_CODE` (VARCHAR2) **NOT NULL** – Error code used by organization
- `GDS_ERROR_CODE_PREFIX` (VARCHAR2) **NOT NULL** – GDS host error code prefix
- `GDS_ERROR_CODE_SUFFIX` (VARCHAR2) **NOT NULL** – GDS host error code suffix
- `DESCRIPTION` (VARCHAR2) – Free form text
- `BOOKING_RESPONSE` (VARCHAR2) **NOT NULL** – Indicates response that applies to Error code
- `BEGIN_DATE` (DATE) – Date when Error code is available for the booking process
- `END_DATE` (DATE) – Date when Error code is deactivated
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `MANUAL_PROCESS_YN` (VARCHAR2) – Indicates if bookings received with this error code require manual correction
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)