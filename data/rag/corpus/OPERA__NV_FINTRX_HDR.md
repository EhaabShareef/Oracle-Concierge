# OPERA.NV_FINTRX_HDR

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – Property record belongs to.
- `NV_HDR_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID.
- `NV_CONFIG_SEQ_NO` (NUMBER) **NOT NULL** – Unique ID of the configuration used to populate this record.
- `TRX_NO` (NUMBER) **NOT NULL** – Unique ID of the folio, links back to FINANCIAL_TRANSACTIONS.TRX_NO.
- `FILTER_CHAR1` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR2` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR3` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR4` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_CHAR5` (VARCHAR2) – De-normalized character value from DTL table for faster access when filtering. Note that the lenght of the filter column is less than the detail column.
- `FILTER_NUM1` (NUMBER) – De-normalized numeric value from DTL table for faster access when filtering.
- `FILTER_DATE1` (DATE) – De-normalized date value from DTL table for faster access when filtering.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NV_FINTRX_DTL.RESORT **constraint** OPERA.NV_FINTRX_HDR.RESORT (confidence 0.9)
- OPERA.NV_FINTRX_DTL.NV_HDR_SEQ_NO **constraint** OPERA.NV_FINTRX_HDR.NV_HDR_SEQ_NO (confidence 0.9)