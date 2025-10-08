# OPERA.QR_CODE_HDR

> This table will contain the header records related to QR code definitions.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Stores resort value
- `CODE` (VARCHAR2) **NOT NULL** – Unique Code for this QR code definition
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Stores chain code
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description for this QR code definition
- `COLUMN_SEPARATOR` (VARCHAR2) – Stores the column separator
- `ORDER_BY` (NUMBER) – Priority order for selection
- `INSERT_USER` (NUMBER) **NOT NULL** – Stores the user who created the record
- `INSERT_DATE` (DATE) **NOT NULL** – Stores the date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – Stores the user who modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Stores the date the record was updated
- `FILTER_CONDITION` (VARCHAR2) – Filter condition for the QR code definition

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.QR_CODE_DTL.RESORT **constraint** OPERA.QR_CODE_HDR.RESORT (confidence 0.9)
- OPERA.QR_CODE_DTL.CODE **constraint** OPERA.QR_CODE_HDR.CODE (confidence 0.9)
- OPERA.QR_CODE_DTL.CHAIN_CODE **constraint** OPERA.QR_CODE_HDR.CHAIN_CODE (confidence 0.9)