# OPERA.MEMBERSHIP_AWARD_PRODUCTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Foreign Key to Memberhip_type table.
- `AWARD_TYPE` (VARCHAR2) **NOT NULL** – FK to Membership_awards.
- `PRODUCT` (VARCHAR2) **NOT NULL** – The Product for this Award.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_PRODUCTS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)