# OXI.DMIG_PROPERTY_CONFIG_STATUS

> This table stores the property configuration codes success status

## Columns
- `CONFIG_CODE` (VARCHAR2) **NOT NULL** – Configuration Code Name
- `FIDELIO_COUNT` (NUMBER) – Number of codes/records to be migrated
- `OPERA_COUNT` (NUMBER) – Number of codes/records actually migrated to Opera
- `SUCCESS_RATE` (NUMBER) – % success
- `COMPLETED_YN` (CHAR) **NOT NULL** – This will be N if all the Fidelio records are not processed.
- `INSERT_DATE` (DATE) **NOT NULL** – Date and Time when the record was inserted
- `PROCESSING_TIME` (NUMBER) – Processing Time in Seconds

## Synonyms
- opera (weight 4.789999999999991)