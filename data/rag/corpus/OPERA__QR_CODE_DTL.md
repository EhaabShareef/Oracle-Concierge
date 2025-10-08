# OPERA.QR_CODE_DTL

> This table will contain the detail records related to QR code header definitions.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Stores resort value
- `CODE` (VARCHAR2) **NOT NULL** – Unique Code for this QR code definition
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Stores chain code
- `DTL_SEQ_NO` (NUMBER) **NOT NULL** – Stores unique id
- `DATA_SOURCE` (VARCHAR2) – To store data source for the column name
- `PREFIX` (VARCHAR2) – Stores prefix for the column
- `SUFFIX` (VARCHAR2) – Stores suffix for the column
- `CONSTANT` (VARCHAR2) – Stores constant string or value
- `ORDER_BY` (NUMBER) – Stores the order this column will show
- `INSERT_USER` (NUMBER) **NOT NULL** – Stores the user who created the record
- `INSERT_DATE` (DATE) **NOT NULL** – Stores the date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – Stores the user who modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Stores the date the record was updated
- `COLUMN_NAME` (VARCHAR2) – Stores the column_name, function name or user defined value.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QR_CODE_DTL.RESORT **constraint** OPERA.QR_CODE_HDR.RESORT (confidence 0.9)
- OPERA.QR_CODE_DTL.CODE **constraint** OPERA.QR_CODE_HDR.CODE (confidence 0.9)
- OPERA.QR_CODE_DTL.CHAIN_CODE **constraint** OPERA.QR_CODE_HDR.CHAIN_CODE (confidence 0.9)