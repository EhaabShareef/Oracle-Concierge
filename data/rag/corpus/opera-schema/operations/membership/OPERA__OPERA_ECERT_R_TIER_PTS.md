# OPERA.OPERA_ECERT_R_TIER_PTS

## Columns
- `RECORD_ID` (NUMBER) **NOT NULL** – Sequence key id for the record.
- `RULE_ID` (NUMBER) **NOT NULL** – OPERA E-Certificate Rule for which the record is linked to.
- `CERT_CODE` (VARCHAR2) **NOT NULL** – OPERA E-Certificate code for which the record is linked to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Valid values are TRX, ECERT, EXP, ADJ.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name table.
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – Link to memberships.
- `TIER_STAY_PTS` (NUMBER) – Tier stay points.
- `TIER_NIGHT_PTS` (NUMBER) – Tier night points.
- `TIER_REVENUE_PTS` (NUMBER) – Tier revenue points.
- `POSTING_DATE` (DATE) – Date of posting the record.
- `EXPIRY_DATE` (DATE) – Expiry date.
- `TIER_STAY_PTS_REQ` (NUMBER) – Tier stay points required.
- `TIER_NIGHT_PTS_REQ` (NUMBER) – Tier night points required.
- `TIER_REVENUE_PTS_REQ` (NUMBER) – Tier revenue points required.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user who updated the record.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level.
- `REF_ID` (NUMBER) – Membership trx ID or E-Certificate ID.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) **NOT NULL** – Membership card number.

## Synonyms
- opera (weight 4.789999999999991)