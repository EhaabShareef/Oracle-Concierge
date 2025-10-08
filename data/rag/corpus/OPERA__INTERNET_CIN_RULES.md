# OPERA.INTERNET_CIN_RULES

> Stores the rules for the internet check-in functionality.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code the record belongs to.
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `RULE_TYPE` (VARCHAR2) **NOT NULL** – Rule Type. Allowed values are VIP MARKET MEMBER RATE ORIGIN GUARANTEE SPECIAL TIME.
- `BEGIN_DATE` (DATE) **NOT NULL** – Date which the rule will start to be active.
- `END_DATE` (DATE) **NOT NULL** – Date which the rule will be inactive.
- `INSERT_DATE` (DATE) – Date when the record is created.
- `INSERT_USER` (NUMBER) – User who created the record.
- `UPDATE_DATE` (DATE) – Date when the record is last updated.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `RULE_ID` (NUMBER) **NOT NULL** – Generated from sequence.
- `ALLOW_RESTRICT` (VARCHAR2) **NOT NULL** – Indicates whether this rule defines the values that will restrict or allow the internet check-in. Will be used in future versions.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INTERNET_CIN_RULES_MEM.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)
- OPERA.INTERNET_CIN_RULES_SPECIALS.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)
- OPERA.INTERNET_CIN_RULES_DETAILS.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)
- OPERA.INTERNET_CIN_RULES_TIME.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)