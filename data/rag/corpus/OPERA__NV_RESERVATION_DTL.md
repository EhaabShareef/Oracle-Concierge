# OPERA.NV_RESERVATION_DTL

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – Property record belongs to.
- `NV_DTL_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID.
- `NV_HDR_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID of the parent record.
- `ITEM_NAME` (VARCHAR2) **NOT NULL** – Name of this name-value pair.
- `ITEM_VALUE` (VARCHAR2) – Value of this name-value pair.
- `DATA_TYPE` (VARCHAR2) – Data type of the item value (VARCHAR2, NUMBER, DATE).
- `FORMAT_STRING` (VARCHAR2) – The format used to convert NUMBER or DATE values into the character value stored in ITEM_VALUE.
- `ORIGIN` (VARCHAR2) – Where did the value of ITEM_VALUE come from, e.g. USER INPUT, API, RESERVATION, PROFILE, etc.
- `ORIGIN_ID` (VARCHAR2) – Unique ID of the record from which ITEM_VALUE was copied or API Name.
- `ORIGIN_COL` (VARCHAR2) – Column name of the record from which ITEM_VALUE was copied.
- `ENCRYPTED_YN` (VARCHAR2) – Indicates whether ITEM_VALUE is encrypted
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `USAGE_INSTRUCTIONS` (VARCHAR2) – Usage instructions for this value, e.g. PFH=Print Folio Header, PFD=Print Folio Detail.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NV_RESERVATION_DTL.RESORT **constraint** OPERA.NV_RESERVATION_HDR.RESORT (confidence 0.9)
- OPERA.NV_RESERVATION_DTL.NV_HDR_SEQ_NO **constraint** OPERA.NV_RESERVATION_HDR.NV_HDR_SEQ_NO (confidence 0.9)