# OPERA.RESORT_ORIGINS_OF_BOOKING

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `SOURCE_CODE` (VARCHAR2) **NOT NULL** – Source code
- `DESCRIPTION` (VARCHAR2) – Source description
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INTERNET_SALES_YN` (VARCHAR2) – Indicates if the source code is marked to track internet sales.
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `SC_ORDERBY` (NUMBER) – S&C Display Sequence
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `PARENT_SOURCE_CODE` (VARCHAR2) – Source group associated to the source code

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_SET.RESORT **constraint** OPERA.RESORT_ORIGINS_OF_BOOKING.RESORT (confidence 0.9)
- OPERA.RATE_SET.SOURCE_CODE **constraint** OPERA.RESORT_ORIGINS_OF_BOOKING.SOURCE_CODE (confidence 0.9)
- OPERA.RATE_HEADER.RESORT **constraint** OPERA.RESORT_ORIGINS_OF_BOOKING.RESORT (confidence 0.9)
- OPERA.RATE_HEADER.SOURCE_CODE **constraint** OPERA.RESORT_ORIGINS_OF_BOOKING.SOURCE_CODE (confidence 0.9)