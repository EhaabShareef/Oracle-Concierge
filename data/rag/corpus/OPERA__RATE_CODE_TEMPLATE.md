# OPERA.RATE_CODE_TEMPLATE

> Rate Code Template table which will be used to store rate codes to be used across properties

## Columns
- `RATE_CODE` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2) – Description of the rate code
- `LVL` (NUMBER) – Level
- `GROUP_CODE` (VARCHAR2) – Group code
- `BEGIN_BOOKING_DATE` (DATE) **NOT NULL** – The begin sell date of the rate code
- `END_BOOKING_DATE` (DATE) – The end sell date of the rate code
- `DISPLAY_SEQ` (NUMBER) – Order in which the rate codes should be displayed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `EXTERNAL_VALUE` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NEGOTIATED_YN` (VARCHAR2) – Indicates if the rate code is negotiated or not.
- `MFN_UPLOAD_YN` (VARCHAR2) – Flag used to determine if the rate code is to be sent to MyFidelio.net, if the rate is being received from a V6, V7, V8 or OPMS on a lower version on which flag used to determine if the rate code is to be sent to MyFidelio.net does not exist on the rate header.

## Synonyms
- opera (weight 4.789999999999991)