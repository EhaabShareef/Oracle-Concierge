# OPERA.GDS_RATE_CATEGORY

## Columns
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Valid GDS Host
- `GDS_RATE_CATEGORY` (VARCHAR2) **NOT NULL** – GDS host code for rate category
- `GDS_SHOPPING_CATEGORY` (VARCHAR2) **NOT NULL** – Indicates shopping order for rate category
- `DESCRIPTION` (VARCHAR2)
- `INACTIVE_DATE` (DATE)
- `INSERT_DATE` (DATE) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `NEGOTIATED_ONLY` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `CREDENTIAL_REQ_YN` (VARCHAR2) – Indicates if rate category being used for booking required to show any credential like driving licence, passport etc.

## Synonyms
- opera (weight 4.789999999999991)