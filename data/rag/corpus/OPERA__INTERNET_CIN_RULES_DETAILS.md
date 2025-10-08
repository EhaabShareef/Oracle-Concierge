# OPERA.INTERNET_CIN_RULES_DETAILS

> Details for the internet_cin_rules table.

## Columns
- `RULE_ID` (NUMBER) **NOT NULL** – Rule id to refer the parent record.
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Rule Type.
- `CODE` (VARCHAR2) **NOT NULL** – Code. Is used for different rule types.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INTERNET_CIN_RULES_DETAILS.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)