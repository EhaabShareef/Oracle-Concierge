# OPERA.TC$_GROUPS_TEMPLATE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `TC_GROUP` (VARCHAR2) **NOT NULL** – The name or code of the group that this record applies to.
- `TC_TRANSACTION_TYPE` (VARCHAR2) **NOT NULL** – The Transaction Type to which this group belongs to.
- `DESCRIPTION` (VARCHAR2) – Description of the group this record applies to.
- `IND_REVENUE_GP` (VARCHAR2) – Indicates if the group is a Revenue Earning Group.
- `INTERNAL_YN` (VARCHAR2) – Identifies an internal transaction code group.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `RESULT_INCLUDED_IN_SUM_ARRAY` (VARCHAR2) – Three characters representing S1, S2, S3. If any of these checked in the screen, it would be 1 else it would be 0 in the column population.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TC$_SUBGROUPS_TEMPLATE.CHAIN_CODE **constraint** OPERA.TC$_GROUPS_TEMPLATE.CHAIN_CODE (confidence 0.9)
- OPERA.TC$_SUBGROUPS_TEMPLATE.TC_GROUP **constraint** OPERA.TC$_GROUPS_TEMPLATE.TC_GROUP (confidence 0.9)