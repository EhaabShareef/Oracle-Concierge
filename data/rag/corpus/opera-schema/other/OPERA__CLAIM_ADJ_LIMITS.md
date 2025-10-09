# OPERA.CLAIM_ADJ_LIMITS

## Columns
- `CLAIM_ADJ_LIMIT_CODE` (VARCHAR2) **NOT NULL** – Claim adjustment limit code.
- `AW_PTS_LOWER_LIMIT` (NUMBER) – Lower limit for award.
- `AW_PTS_UPPER_LIMIT` (NUMBER) – Higher limit for award.
- `TIER_PTS_STAY_LOWER_LIMIT` (NUMBER) – Lower limit for tier points for stay.
- `TIER_PTS_STAY_UPPER_LIMIT` (NUMBER) – Higher limit for tier points for stay.
- `TIER_PTS_NIGHTS_LOWER_LIMIT` (NUMBER) – Lower limit for tier points for nights.
- `TIER_PTS_NIGHTS_UPPER_LIMIT` (NUMBER) – Higher limit for tier points for nights.
- `TIER_PTS_REV_LOWER_LIMIT` (NUMBER) – Lower limit for tier points for revenue.
- `TIER_PTS_REV_UPPER_LIMIT` (NUMBER) – Higher limit for tier points for revenue.
- `BILLING_GROUP` (VARCHAR2) – Billing Group for the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)