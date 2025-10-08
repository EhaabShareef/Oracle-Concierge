# OPERA.ORMS_COMPETITOR_DATA_LOG

## Columns
- `RECORD_ID` (NUMBER) **NOT NULL** – Internal ID.
- `REQUEST_DATE` (DATE) **NOT NULL** – Date when Request was sent.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `SHOPPER_CODE` (VARCHAR2) **NOT NULL** – Shopper Code.
- `COMPETITOR_RESORT` (VARCHAR2) **NOT NULL** – Competitor Resort Code.
- `TRAVELSITE_CODE` (VARCHAR2) **NOT NULL** – Competitor Travel Site.
- `ARRIVAL_DATE` (DATE) **NOT NULL** – Requested Arrival Date.
- `LOS` (NUMBER) **NOT NULL** – Requested LOS.
- `TRAVELSITE_RATE_CODE` (VARCHAR2) **NOT NULL** – Returned Travel Site Rate Code.
- `TRAVELSITE_ROOMTYPE_CODE` (VARCHAR2) **NOT NULL** – Returned Travel Site Room Type.
- `AVAILABILITY_STATUS` (VARCHAR2) **NOT NULL** – Returned Availability Status.
- `AMOUNT_1` (NUMBER) – Returned Amount for  1 adult.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request ID (coming from orms_copetitor_log_seq - Sequence)

## Synonyms
- opera (weight 4.789999999999991)