# OPERA.FISCAL_NV_DTL

> This table will contain the detail records related to Responses from FLIP.

## Columns
- `FISCAL_RESPONSE_ID` (NUMBER) **NOT NULL** – Oracle Sequence to identify header row in table.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code where the Fiscal Operation was performed.
- `RESPONSE_NAME` (VARCHAR2) **NOT NULL** – Name of the response item
- `RESPONSE_VALUE` (VARCHAR2) – Value of the response Item
- `RESPONSE_SEQ_NO` (NUMBER) **NOT NULL** – Sequence number of response item
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date of the resort
- `IMAGE` (BLOB) – Large objects such as QR Code
- `RESPONSE_TYPE` (VARCHAR2) **NOT NULL** – Type of response item
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date on which the record is inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who performed the Fiscal Operation.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date on which the record is Updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User who performed the Fiscal Operation.
- `EXTENDED_RESPONSE_VALUE` (CLOB) – To store the response value as CLOB
- `PARTNER_CODE` (VARCHAR2) – Fiscal Partner Code from fiscal_partners table.
- `USAGE_INSTRUCTIONS` (VARCHAR2) – Usage instructions for the response item e.g. Show in the report / show in a screen.

## Synonyms
- opera (weight 4.789999999999991)