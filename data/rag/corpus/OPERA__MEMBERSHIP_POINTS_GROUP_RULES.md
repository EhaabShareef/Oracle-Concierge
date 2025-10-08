# OPERA.MEMBERSHIP_POINTS_GROUP_RULES

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Link to membership type.
- `MEMBERSHIP_POINTS_SEQNO` (NUMBER) **NOT NULL** – Rule seq id.
- `RULE_GROUP` (VARCHAR2) **NOT NULL** – Code from rule group.
- `INSERT_USER` (NUMBER) – User id which created the record.
- `UPDATE_USER` (NUMBER) – User id which last updated the record.
- `UPDATE_DATE` (DATE) – Date when rule group was last updated.
- `INSERT_DATE` (DATE) – Date when rule group was created.

## Synonyms
- opera (weight 4.789999999999991)