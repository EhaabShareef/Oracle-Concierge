# OPERA.ORIGINS_OF_BOOKING_TEMPLATE

## Columns
- `SOURCE_CODE` (VARCHAR2) **NOT NULL** – Source code
- `PARENT_SOURCE_CODE` (VARCHAR2) – Source group of the source code
- `DESCRIPTION` (VARCHAR2) – Description of the the source code
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `SC_ORDERBY` (NUMBER) – S&C Display Sequence
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INTERNET_SALES_YN` (VARCHAR2) – Indicates if the source code is marked to track internet sales.

## Synonyms
- opera (weight 4.789999999999991)