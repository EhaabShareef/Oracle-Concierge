# OPERA.ASCII_FFORMAT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FORMAT_TYPE` (VARCHAR2) **NOT NULL** – format types
- `CORPORATE_ID` (VARCHAR2) – Corporate Id
- `HOTEL_ID` (VARCHAR2) – Hotel Id
- `TAX_ID` (NUMBER) – Tax Id
- `TAX_TYPE` (VARCHAR2) – Tax Type for the Resort
- `REPORTING_CURRENCY` (VARCHAR2) – The currency in which it is reported.
- `REMITTING_CURRENCY` (VARCHAR2) – The currency in which it is paid.
- `REPORTING_METHOD` (VARCHAR2) – Reporting method of the currency
- `TRANSMISSION_ID` (VARCHAR2) – Transmission Id is used for Bank purpose
- `EXPORT_FILE` (VARCHAR2) – Export File Name
- `LAST_EXPORT_DATE` (DATE) – Last Export File Run Date
- `LAST_EXPORT_FILE_NO` (NUMBER) – Last Export Run File Number
- `CNTRY_ISO_IND` (VARCHAR2) – ISO Country Code
- `COMPRESSED_FILE_EXT` (VARCHAR2) – valid file extension for export type eg. dcr for HCC export type.
- `CNTRY_TAXING_AUTHORITY` (VARCHAR2) – Country of taxing authority.
- `COMPANY` (VARCHAR2) – Company Name
- `TRANS_LETT_ADDR1` (VARCHAR2) – Address line 1, to be printed on Transmission Letter.
- `TRANS_LETT_ADDR2` (VARCHAR2) – Address line 2, to be printed on Transmission Letter.
- `TRANS_LETT_ADDR4` (VARCHAR2) – Address line 4, to be printed on Transmission Letter.
- `TRANS_LETT_ADDR5` (VARCHAR2) – Address line 5, to be printed on Transmission Letter.
- `TRANS_LETT_TEL` (VARCHAR2) – Telephone number, to be printed on Transmission Letter.
- `TRANS_LETT_FAX` (VARCHAR2) – Fax number, to be printed on Transmission Letter.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `FILENAME_FORMAT` (VARCHAR2) – Defines the file Name format for the EFT output file
- `CHAIN_NAME` (VARCHAR2) – Chain of Hotel/Property Name
- `TRANS_LETT_ADDR3` (VARCHAR2) – Address line 3, to be printed on Transmission Letter.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ASCII_FFORMAT.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)