# OPERA.MEMBERSHIP_POINTS_GROUPS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Link to membership type.
- `RULE_GROUP` (VARCHAR2) **NOT NULL** – Code from rule group.
- `DESCRIPTION` (VARCHAR2) – Description of the group.
- `ORDER_BY` (NUMBER) – Sequence number of the group.
- `INACTIVE_DATE` (DATE) – Date when rule group was inactivated.
- `INSERT_USER` (NUMBER) – User id which created the record.
- `INSERT_DATE` (DATE) – Date when rule group was created.
- `UPDATE_USER` (NUMBER) – User id which last updated the record.
- `UPDATE_DATE` (DATE) – Date when rule group was last updated.

## Synonyms
- opera (weight 4.789999999999991)