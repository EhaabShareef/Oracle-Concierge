# OPERA.LMI_COL_MAP

## Columns
- `DATA_TYPE` (VARCHAR2) **NOT NULL** – Data Type of the data.
- `REQUIRED_YN` (VARCHAR2) **NOT NULL** – Indicates if data field can be null or not.
- `UNIQUE_YN` (VARCHAR2) **NOT NULL** – Indicates if data field should be unique.
- `PII_YN` (VARCHAR2) **NOT NULL** – Indicates if data field is PII data.
- `LOG_YN` (VARCHAR2) – Indicates if data field should be present in the Errors CSV file.
- `MAX_DATA_LENGTH` (NUMBER) – Identifies the maximum length of the attribute coming from csv for Import data
- `TEMPLATE_COL_NAME` (VARCHAR2) **NOT NULL** – The name of the column in the template file.
- `STAGING_COL_NAME` (VARCHAR2) **NOT NULL** – The name of the stage table column.
- `FILE_TYPE` (VARCHAR2) – File Type for which the template columns and stage table column is being mapped.

## Synonyms
- opera (weight 4.789999999999991)