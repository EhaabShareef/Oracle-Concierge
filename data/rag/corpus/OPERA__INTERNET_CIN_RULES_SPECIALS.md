# OPERA.INTERNET_CIN_RULES_SPECIALS

> This table stores the specials for the internet_cin_rules table.

## Columns
- `RULE_ID` (NUMBER) **NOT NULL** – Rule Id to refer the parent record of intrnet_cin_rules table.
- `PREFERENCE_SEQ_ID` (NUMBER) **NOT NULL** – Preference ID.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INTERNET_CIN_RULES_SPECIALS.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)