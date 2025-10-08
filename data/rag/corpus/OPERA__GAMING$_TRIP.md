# OPERA.GAMING$_TRIP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv_Name_ID from reservation_name table
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID from name table
- `ACTUAL_TABLE` (NUMBER) – Actual table payouts/wins
- `ACTUAL_SLOT` (NUMBER) – Actual slot payouts/wins
- `ACTUAL_OTHER` (NUMBER) – Actual other payouts/wins
- `CREDIT` (NUMBER) – Credit rating/credit line
- `SKILL_RATING` (VARCHAR2) – Skill Level/Player Rating
- `PREFERRED_GAME` (VARCHAR2) – Game Preference
- `PLAYER_TABLE` (NUMBER) – Player Table results/wins
- `PLAYER_SLOT` (NUMBER) – Player Slots results/wins
- `PLAYER_OTHER` (NUMBER) – Player other results/wins
- `THEORETICAL_TABLE` (NUMBER) – Theoretical table wins
- `THEORETICAL_SLOT` (NUMBER) – Theoretical slot wins
- `INSERT_DATE` (DATE) **NOT NULL** – Date record was inserted
- `INSERT_USER` (NUMBER) **NOT NULL** – User that inserted the record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that last updated the record
- `THEORETICAL_OTHER` (NUMBER) – Theoretical other wins

## Synonyms
- opera (weight 4.789999999999991)