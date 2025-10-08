# OPERA.INTERNET_CIN_RULES_MEM

> This table stores the membership related details for the internet_cin_rules table.

## Columns
- `RULE_ID` (NUMBER) **NOT NULL** – Rule Id to refer the parent record of internet_cin_rules table.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership Type.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INTERNET_CIN_RULES_MEM.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)