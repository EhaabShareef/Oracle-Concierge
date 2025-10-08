# OPERA.CUSTOM_CHARGE_EXEMPTION_STATS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `AMOUNT` (NUMBER) – Custom Charge Amount posted.
- `CHARGE_FLAG` (VARCHAR2) – Used to identify Adjustments and other statuses.
- `GUID` (RAW) – Unique Row-Identifier.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `EXEMPTION_CODE` (VARCHAR2) – Property / Custom Exemption Code.
- `DESCRIPTION` (VARCHAR2) – Description.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `TOTAL_ELIGIBLE_QTY` (NUMBER) – Total Eligible quantity to represent custom charge posting or the quantity of exemption.

## Synonyms
- opera (weight 4.789999999999991)