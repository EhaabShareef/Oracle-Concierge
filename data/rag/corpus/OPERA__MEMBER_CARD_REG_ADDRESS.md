# OPERA.MEMBER_CARD_REG_ADDRESS

## Columns
- `RECORD_ID` (NUMBER) **NOT NULL**
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `ADDRESS_ID` (NUMBER) – Address id from local system.
- `ADDRESS_TYPE` (VARCHAR2) **NOT NULL** – The type of address.
- `ADDRESS2` (VARCHAR2) – The second line of street address.
- `ADDRESS3` (VARCHAR2) – The third line of street address.
- `ADDRESS4` (VARCHAR2) – The fourth line of street address.
- `CITY` (VARCHAR2) – The city for this address.
- `COUNTRY` (VARCHAR2) – Country .
- `PROVINCE` (VARCHAR2) – Province.
- `STATE` (VARCHAR2) – The state of this address.
- `ZIP_CODE` (VARCHAR2) – The postal code of this address.
- `PRIMARY_YN` (VARCHAR2) – Profile having Multiple Addresses, Need to have one Primary Address for each Type.
- `LANGUAGE_CODE` (VARCHAR2) – Language Code for Address Format.
- `POSTAL_CODE_EXT` (VARCHAR2)
- `BAR_CODE` (VARCHAR2) – The postal barcode for the address.
- `VALID_YN` (VARCHAR2) – Valid Profile or Suspended.
- `ERROR_DESC` (VARCHAR2) – Stage Profile Error Description .
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `MEMBER_CARD_REG_CODE` (VARCHAR2) **NOT NULL** – Key code that identify the record. Links to MEMBER_CARD_REG table.
- `ADDRESS1` (VARCHAR2) – The first line of street address.

## Synonyms
- opera (weight 4.789999999999991)