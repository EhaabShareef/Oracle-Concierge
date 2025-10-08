# OPERA.NAME_ADDRESS

## Columns
- `ADDRESS_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `NAME_ID` (NUMBER) **NOT NULL** – The reference to the NAME record that owns this address.
- `ADDRESS_TYPE` (VARCHAR2) **NOT NULL** – The type of address.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `BEGIN_DATE` (DATE) – Not used.
- `END_DATE` (DATE) – Not used.
- `ADDRESS1` (VARCHAR2) – The first line of street address.
- `ADDRESS2` (VARCHAR2) – The second line of street address.
- `ADDRESS3` (VARCHAR2) – The third line of street address.
- `ADDRESS4` (VARCHAR2) – The fourth line of street address.
- `CITY` (VARCHAR2) – The city for this address.
- `COUNTRY` (VARCHAR2) – Country .
- `PROVINCE` (VARCHAR2) – Province.
- `STATE` (VARCHAR2) – The state of this address.
- `ZIP_CODE` (VARCHAR2) – The postal code of this address.
- `PRIMARY_YN` (VARCHAR2) – Profile having Multiple Addresses, Need to have one Primary Address for each Type.
- `FOREIGN_COUNTRY` (VARCHAR2) – Not used.
- `IN_CARE_OF` (VARCHAR2) – Not used.
- `CITY_EXT` (VARCHAR2) – City Extension mainly used for UK addresses.
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize with Laptop. (not used)
- `LANGUAGE_CODE` (VARCHAR2)
- `CLEANSED_STATUS` (VARCHAR2) – Status of Address Cleansing. Null = Record is not cleansed. C = Cleansed. F = Failure.
- `CLEANSED_DATETIME` (DATE) – The Timestamp when this record was cleansed.
- `CLEANSED_ERRORMSG` (VARCHAR2) – The error message why this record was not cleansed.
- `CLEANSED_VALIDATIONSTATUS` (VARCHAR2) – Validation Status as returned by the Address Cleansing System.
- `CLEANSED_MATCHSTATUS` (VARCHAR2) – Specifies how the address elements match with the postal reference data.
- `BARCODE` (VARCHAR2) – The postal barcode for the address.
- `LAST_UPDATED_RESORT` (VARCHAR2) – Last property that updated this record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AR$_ACCOUNT.ADDRESS_ID **constraint** OPERA.NAME_ADDRESS.ADDRESS_ID (confidence 0.9)
- OPERA.NAME_ADDRESS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)