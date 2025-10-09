# OPERA.NV_RESERVATION_HDR

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – Property record belongs to.
- `NV_HDR_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID.
- `NV_CONFIG_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID of the configuration used to populate this record.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Unique ID of the reservation, links back to RESERVATION_NAME.RESV_NAME_ID.
- `FILTER_CHAR1` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR2` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR3` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR4` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR5` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_NUM1` (NUMBER) – De-normalized numeric value from DTL table for faster access when filtering.
- `FILTER_DATE1` (DATE) – De-normalized date value from DTL table for faster access when filtering.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NV_RESERVATION_DTL.RESORT **constraint** OPERA.NV_RESERVATION_HDR.RESORT (confidence 0.9)
- OPERA.NV_RESERVATION_DTL.NV_HDR_SEQ_NO **constraint** OPERA.NV_RESERVATION_HDR.NV_HDR_SEQ_NO (confidence 0.9)