# OPERA.CASHIER$_CLOSURE_DETAILS

## Columns
- `CLOSURE_NO` (NUMBER) **NOT NULL** – Cashier closure number for this cashier_id.
- `BAG_NUMBER` (VARCHAR2) – Bag number used while closing a cashier during a shift.
- `BAG_PAYMENT_TYPE` (VARCHAR2) – Payment type of the bag - CASH / OTHERS
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `GUID` (RAW) – Unique Row Identifier.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CASHIER_ID` (NUMBER) **NOT NULL** – Cashier ID from cashiers$ table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CASHIER$_CLOSURE_DETAILS.RESORT **constraint** OPERA.CASHIER$_CLOSURES.RESORT (confidence 0.9)
- OPERA.CASHIER$_CLOSURE_DETAILS.CASHIER_ID **constraint** OPERA.CASHIER$_CLOSURES.CASHIER_ID (confidence 0.9)
- OPERA.CASHIER$_CLOSURE_DETAILS.CLOSURE_NO **constraint** OPERA.CASHIER$_CLOSURES.CLOSURE_NO (confidence 0.9)