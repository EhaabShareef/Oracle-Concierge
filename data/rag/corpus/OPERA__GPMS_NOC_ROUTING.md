# OPERA.GPMS_NOC_ROUTING

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code; used to find the matching reservation in OPERA.
- `LEGACY_NO` (VARCHAR2) **NOT NULL** – Unique ID from legacy system; used to find the matching reservation in OPERA.
- `START_DATE` (DATE) – Routing Start Date, if null, arrival date is assumed.
- `END_DATE` (DATE) – Routing End Date, if null, departure date is assumed.
- `WINDOW_YN` (VARCHAR2) **NOT NULL** – If Y, route to a different window of the same reservation. If N route to a different reservation..
- `WINDOW_NO` (NUMBER) – Mandatory, if WINDOW_YN=Y. Valid values = 2 – 8. Must be empty when WINDOW_YN=N.
- `TARGET_NO` (VARCHAR2) – Mandatory if WINDOW_YN=N. Needs to contain the legacy folio number of the target reservation for the routing. Must be empty if WINDOW_YN=Y.
- `ROUTING_RT` (VARCHAR2) **NOT NULL** – If R, the routing is done with Routing Codes. If T, the routing is done with Transaction Codes.
- `SEQ_NO` (NUMBER) – Unique sequence number; populated by SQL Loader and used internally during processing.
- `PROCESSED_YN` (VARCHAR2) – Indicates if the record has been processed successfully; used internally during processing.
- `RT_CODES` (VARCHAR2) **NOT NULL** – If ROUTING_RT = R this field needs to hold the OPERA configured Routing Codes that apply. Comma separated values, if multiple. If ROUTING_RT = T this fields needs to hold the OPERA configured Transaction Codes that apply. Comma separated values, if multiple.

## Synonyms
- opera (weight 4.789999999999991)