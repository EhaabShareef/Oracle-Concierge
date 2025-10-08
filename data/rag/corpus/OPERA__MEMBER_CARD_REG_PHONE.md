# OPERA.MEMBER_CARD_REG_PHONE

## Columns
- `MEMBER_CARD_REG_CODE` (VARCHAR2) **NOT NULL** – Key code that identify the record. Links to MEMBER_CARD_REG table.
- `PHONE_TYPE` (VARCHAR2) **NOT NULL** – The type of this phone number.
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – The phone number for this record.
- `PHONE_ROLE` (VARCHAR2) – Role in which this phone type belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `PHONE_ID` (NUMBER) – Local system phone id if exists.
- `VALID_YN` (VARCHAR2) – Record is Valid.
- `ERROR_DESC` (VARCHAR2) – Stage Profile Error Description.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary telephone number in the case of multiple phone numbers on a profile.

## Synonyms
- opera (weight 4.789999999999991)