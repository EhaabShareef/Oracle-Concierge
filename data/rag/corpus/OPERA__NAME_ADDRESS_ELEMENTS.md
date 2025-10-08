# OPERA.NAME_ADDRESS_ELEMENTS

## Columns
- `FOLIO_ADDR_ELEMENT_ID` (NUMBER) **NOT NULL** – Oracle sequence to identify different attribute values of an address.
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID.
- `ADDRESS_ID` (NUMBER) **NOT NULL** – Address ID of the profile.
- `FOL_COST_CENTER` (VARCHAR2) – Cost Center of the address.
- `FOL_ACCOUNT` (VARCHAR2) – Account Code of the address.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `INACTIVE_DATE` (DATE) – The date this record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.

## Synonyms
- opera (weight 4.789999999999991)