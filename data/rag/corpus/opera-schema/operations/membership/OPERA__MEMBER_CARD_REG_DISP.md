# OPERA.MEMBER_CARD_REG_DISP

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `CODE_TYPE_KEYVAL` (VARCHAR2) – Data value of the type of entity.
- `REQUIRED_YN` (VARCHAR2) – Visible or not.
- `SID_YN` (VARCHAR2) – Indicate if it is SID data.
- `ORDER_BY` (NUMBER) – Order of display on the configuration field only.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – Item or collection  name.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Type of the Membership.
- `DISPLAY_MODE` (VARCHAR2) **NOT NULL** – Display Mode.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)