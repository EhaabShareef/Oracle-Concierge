# OPERA.RATE_RULES

> This table stores the rules for membership related rate functionalities.

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort the record belongs to.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Rule Code.
- `DESCRIPTION` (VARCHAR2) – Description of the rule.
- `BEGIN_DATE` (DATE) **NOT NULL** – Date for which the rule will be efective.
- `END_DATE` (DATE) **NOT NULL** – Date for which the rule will end being efective.
- `ACTIVE_YN` (VARCHAR2) **NOT NULL** – Indicates whether a rule is active or not.
- `INSERT_DATE` (DATE) **NOT NULL** – Insertion date of record.
- `LATEST_TOB` (DATE) – Latest time of booking for guaranteed availability. Only Time part is used.
- `DAYS_TO_DOA` (NUMBER) – Number of days to day of arrival for guaranteed availability.
- `UPDATE_DATE` (DATE) **NOT NULL** – Last update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Last update user.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created the record.
- `GUARANTEED_YN` (VARCHAR2) – Indicates whether the rule is used for member guaranteed availability.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_RULES_DETAILS.RESORT **constraint** OPERA.RATE_RULES.RESORT (confidence 0.9)
- OPERA.RATE_RULES_DETAILS.RULE_CODE **constraint** OPERA.RATE_RULES.RULE_CODE (confidence 0.9)
- OPERA.RATE_RULES_MEMBERSHIPS.RESORT **constraint** OPERA.RATE_RULES.RESORT (confidence 0.9)
- OPERA.RATE_RULES_MEMBERSHIPS.RULE_CODE **constraint** OPERA.RATE_RULES.RULE_CODE (confidence 0.9)