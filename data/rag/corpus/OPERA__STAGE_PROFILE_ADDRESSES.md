# OPERA.STAGE_PROFILE_ADDRESSES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL**
- `ADDRESS_TYPE` (VARCHAR2) **NOT NULL**
- `ADDRESS1` (VARCHAR2) **NOT NULL**
- `ADDRESS2` (VARCHAR2)
- `ADDRESS3` (VARCHAR2)
- `ADDRESS4` (VARCHAR2)
- `CITY` (VARCHAR2)
- `STATE` (VARCHAR2)
- `ZIP_CODE` (VARCHAR2)
- `COUNTRY` (VARCHAR2)
- `VALID_YN` (VARCHAR2)
- `ERROR_DESC` (VARCHAR2)
- `PRIMARY_YN` (VARCHAR2)
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `LANGUAGE_CODE` (VARCHAR2) – Language code for the address.
- `POSTAL_CODE_EXT` (VARCHAR2) – Postal code extension for the address.
- `BAR_CODE` (VARCHAR2) – The postal barcode for the address.
- `CLEANSED_STATUS` (VARCHAR2) – Status of Address Cleansing. Null = Record is not cleansed. C = Cleansed. F = Failure.

## Synonyms
- opera (weight 4.789999999999991)