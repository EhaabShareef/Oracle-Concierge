# OPERA.TC$_SUBGROUPS_TEMPLATE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `TC_GROUP` (VARCHAR2) **NOT NULL** – The group name this Sub-Group belongs to.
- `TC_SUBGROUP` (VARCHAR2) **NOT NULL** – The Sub-Group name this record applies to.
- `DESCRIPTION` (VARCHAR2) – The description of the Sub-Group this record applies to.
- `TC_TRANSACTION_TYPE` (VARCHAR2) **NOT NULL** – The transaction type to which this Group belongs to.
- `IND_REVENUE_GP` (VARCHAR2) – Indicates if the Sub-Group is a Revenue Earning Sub-Group.
- `SUB_GP_TYPE` (VARCHAR2) – Sub-Group level code to group all attached transaction codes into one of the different pre-defined categories.
- `FREQUENT_FLYER_YN` (VARCHAR2) – Indicates if the Sub Group may be eligible for membership points calculation.
- `GP_POINTS_REDEMPTION_YN` (VARCHAR2) – HYATT mode: Identifies if the transaction code is eligible for Membership Points redemption.
- `INTERNAL_YN` (VARCHAR2) – Identifies an internal transaction code subgroup.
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
- OPERA.TRX$_CODES_TEMPLATE.CHAIN_CODE **constraint** OPERA.TC$_SUBGROUPS_TEMPLATE.CHAIN_CODE (confidence 0.9)
- OPERA.TRX$_CODES_TEMPLATE.TC_GROUP **constraint** OPERA.TC$_SUBGROUPS_TEMPLATE.TC_GROUP (confidence 0.9)
- OPERA.TRX$_CODES_TEMPLATE.TC_SUBGROUP **constraint** OPERA.TC$_SUBGROUPS_TEMPLATE.TC_SUBGROUP (confidence 0.9)