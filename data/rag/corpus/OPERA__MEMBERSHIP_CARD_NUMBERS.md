# OPERA.MEMBERSHIP_CARD_NUMBERS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Type of the Membership.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL** – Membership Card Number.
- `NAME_ID` (NUMBER) **NOT NULL** – Reference to the name that owns this record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SOURCE_NAME` (VARCHAR2) – Name if source that made the change. Just for tracking purpose in case of interface.
- `SOURCE_TYPE` (VARCHAR2) – Type of source that registered the change. (API/Interface)

## Synonyms
- opera (weight 4.789999999999991)