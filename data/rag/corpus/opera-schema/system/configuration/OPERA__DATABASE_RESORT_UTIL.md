# OPERA.DATABASE_RESORT_UTIL

> Delivery configuration of export files. Originally designed for OXI to use.

## Columns
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Whether to create a temporary file and move it to actual file once entire data is written to the file (to prevent consumers from reading incomplete files).
- `RESORT` (VARCHAR2) **NOT NULL**
- `OLD_DATABASE_ID` (VARCHAR2) **NOT NULL**
- `STATUS` (VARCHAR2)
- `PROCESSING_MSG` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)