# OPERA.MEMBERSHIP_AWARD_RATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – FK to Membership_types.
- `AWARD_TYPE` (VARCHAR2) **NOT NULL** – FK to Membership_awards.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate code available for this award.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_AWARD_RATES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_RATES.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_RATES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)