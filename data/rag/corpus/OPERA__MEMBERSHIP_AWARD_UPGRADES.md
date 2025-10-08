# OPERA.MEMBERSHIP_AWARD_UPGRADES

## Columns
- `MEMBERSHIP_AWARD_ID` (NUMBER) **NOT NULL**
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Foreign Key to Memberhip_type table.
- `AWARD_TYPE` (VARCHAR2) **NOT NULL** – FK to Membership_awards.
- `FROM_ROOM` (VARCHAR2) **NOT NULL** – Base room to be upgraded.
- `TO_ROOM` (VARCHAR2) **NOT NULL** – Upgraded room.
- `BEGIN_DATE` (DATE) **NOT NULL** – start date award is valid.
- `END_DATE` (DATE) **NOT NULL** – Last date award is valid.
- `POINTS_REQUIRED` (NUMBER) **NOT NULL** – Number of points required for the award.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_AWARD_UPGRADES.MEMBERSHIP_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.MEMBERSHIP_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_UPGRADES.AWARD_TYPE **constraint** OPERA.MEMBERSHIP_AWARDS.AWARD_TYPE (confidence 0.9)
- OPERA.MEMBERSHIP_AWARD_UPGRADES.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_AWARDS.CHAIN_CODE (confidence 0.9)