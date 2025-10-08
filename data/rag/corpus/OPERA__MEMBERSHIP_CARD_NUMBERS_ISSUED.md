# OPERA.MEMBERSHIP_CARD_NUMBERS_ISSUED

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL** – Membership Card Number
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type
- `SEQ_TYPE` (VARCHAR2) **NOT NULL** – Sequence Type
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted the record
- `INSERT_DATE` (DATE) **NOT NULL** – Date when the record is inserted
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last updated user
- `UPDATE_DATE` (DATE) **NOT NULL** – Last updated date
- `SESSION_INFO` (VARCHAR2) – Details of the logon session that created the record

## Synonyms
- opera (weight 4.789999999999991)