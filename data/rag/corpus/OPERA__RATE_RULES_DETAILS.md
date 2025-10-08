# OPERA.RATE_RULES_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort the record belongs to.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Rule Code.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_RULES_DETAILS.RESORT **constraint** OPERA.RATE_RULES.RESORT (confidence 0.9)
- OPERA.RATE_RULES_DETAILS.RULE_CODE **constraint** OPERA.RATE_RULES.RULE_CODE (confidence 0.9)