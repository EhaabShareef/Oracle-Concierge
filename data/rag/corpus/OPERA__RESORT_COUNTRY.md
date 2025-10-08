# OPERA.RESORT_COUNTRY

## Columns
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – Country Code
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `GUEST_ADDRESS_FORMAT` (VARCHAR2) – Property specific Guest Address Format
- `STATISTIC_CODE` (VARCHAR2) – Property specifc Statistic Code
- `REGION_CODE` (VARCHAR2) – Property specifc Region Code
- `SHOW_SEQUENCE` (NUMBER) – Property specifc Display Sequence
- `PRINT_SEQUENCE` (NUMBER) – Property specifc Print Sequence
- `COUNTRY_MAIN_GROUP` (VARCHAR2) – Property specifc Country Main Group
- `INSERT_DATE` (DATE) – The user that created the record.
- `INSERT_USER` (NUMBER) – The date the record was created.
- `UPDATE_DATE` (DATE) – The user that modified the record.
- `UPDATE_USER` (NUMBER) – The date the record was modified.
- `COUNTRY_NAME` (VARCHAR2) – Country description
- `ADDRESSDOCTOR_MODE` (VARCHAR2) – Defines the mode used to invoke Addressdoctor service [INTERACTIVE or FASTCOMPLETION]
- `DISPLAY_COUNTRY_FLAG_YN` (VARCHAR2) – Indicates if the Country Flag should be displayed on the front end.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_COUNTRY.COUNTRY_CODE **constraint** OPERA.COUNTRY$.COUNTRY_CODE (confidence 0.9)
- OPERA.RESORT_COUNTRY.CHAIN_CODE **constraint** OPERA.COUNTRY$.CHAIN_CODE (confidence 0.9)