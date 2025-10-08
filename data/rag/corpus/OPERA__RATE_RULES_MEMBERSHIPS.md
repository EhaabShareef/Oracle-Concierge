# OPERA.RATE_RULES_MEMBERSHIPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort the record belongs to.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Rule Code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_RULES_MEMBERSHIPS.RESORT **constraint** OPERA.RATE_RULES.RESORT (confidence 0.9)
- OPERA.RATE_RULES_MEMBERSHIPS.RULE_CODE **constraint** OPERA.RATE_RULES.RULE_CODE (confidence 0.9)