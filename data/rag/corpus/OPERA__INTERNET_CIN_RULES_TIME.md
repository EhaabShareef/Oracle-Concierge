# OPERA.INTERNET_CIN_RULES_TIME

> This table stores the timing details for teh internet_cin_rules table.

## Columns
- `RULE_ID` (NUMBER) **NOT NULL** – Rule Id to refer the parent record of internet_cin_rules table.
- `ABSOLUTE_YN` (VARCHAR2) **NOT NULL** – Indicates whether the timing rule is absolute or not.
- `ABSOLUTE_EARLIEST_CIN_DAYS` (NUMBER) – Absolute earliest check-in day.
- `ABSOLUTE_EARLIEST_CIN_TIME` (DATE) – Absolute earliest check-in time.
- `ABSOLUTE_LATEST_CIN_DAYS` (NUMBER) – Absolute latest check-in days.
- `ABSOLUTE_LATEST_CIN_TIME` (DATE) – Absolute latest check-in time.
- `RELATIVE_EARLIEST_CIN_TIME` (NUMBER) – Relative earliest check-in time based on the property's check-in time.
- `RELATIVE_LATEST_CIN_TIME` (NUMBER) – Relative latest check-in time based on the property's check-in time.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INTERNET_CIN_RULES_TIME.RULE_ID **constraint** OPERA.INTERNET_CIN_RULES.RULE_ID (confidence 0.9)