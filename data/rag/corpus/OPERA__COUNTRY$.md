# OPERA.COUNTRY$

## Columns
- `NAME` (VARCHAR2) – Not Used.
- `STATUS` (VARCHAR2) – Not Used.
- `GUEST_ADDRESS_FORMAT` (VARCHAR2) **NOT NULL** – Guest Address Format Codes. For Confirmation Letters.
- `PROPERTY_ADDRESS_FORMAT` (VARCHAR2) **NOT NULL** – Property Address Format Codes. For Confirmation Letters.
- `COUNTRY_NAME` (VARCHAR2) **NOT NULL** – Country name.
- `STATISTIC_CODE` (VARCHAR2) **NOT NULL** – Internal
- `REGION_CODE` (VARCHAR2) – Region to which the Country belongs.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ISO_CODE` (VARCHAR2) – ISO standard code for the country
- `ISO_NAME` (VARCHAR2) – ISO standard name for the country
- `SHOW_SEQUENCE` (NUMBER) – Display sequence for LOVs
- `PRINT_SEQUENCE` (NUMBER) – Print sequence for reports
- `COUNTRY_MAIN_GROUP` (VARCHAR2) – Main group of country. Used in statistic reports (e.g. ISTAT)
- `CAN_DELETE_YN` (VARCHAR2) – Indicates if record can be deleted
- `DISPLAY_COUNTRY_FLAG_YN` (VARCHAR2) – Indicates if the Country Flag should be displayed on the front end.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this country.  The primary key for this table.
- `ADDRESSDOCTOR_MODE` (VARCHAR2) – Defines the mode used to invoke Addressdoctor service [INTERACTIVE or FASTCOMPLETION]

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.COUNTRY_LANGUAGES.COUNTRY_CODE **constraint** OPERA.COUNTRY$.COUNTRY_CODE (confidence 0.9)
- OPERA.COUNTRY_LANGUAGES.CHAIN_CODE **constraint** OPERA.COUNTRY$.CHAIN_CODE (confidence 0.9)
- OPERA.RESORT_COUNTRY.COUNTRY_CODE **constraint** OPERA.COUNTRY$.COUNTRY_CODE (confidence 0.9)
- OPERA.RESORT_COUNTRY.CHAIN_CODE **constraint** OPERA.COUNTRY$.CHAIN_CODE (confidence 0.9)