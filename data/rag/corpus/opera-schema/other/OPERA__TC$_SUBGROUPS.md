# OPERA.TC$_SUBGROUPS

## Columns
- `DESCRIPTION` (VARCHAR2) – The Description of the Sub-Group that this record applies to.
- `TC_TRANSACTION_TYPE` (CHAR) **NOT NULL** – The Transaction Type to which this Group belongs.
- `CLASS_1_MANDATORY_YN` (VARCHAR2) – Not Used.
- `CLASS_2_MANDATORY_YN` (VARCHAR2) – Not Used.
- `TAX_YN` (VARCHAR2) – Not Used.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `IND_REVENUE_GP` (VARCHAR2) – Flag to indicate whether or not the Sub-Group that this record applies to is a Revenue Earning Sub-Group.
- `SUB_GP_TYPE` (VARCHAR2) – Sub-Group level code to group all attached transaction codes into one of the different pre-defined categories.
- `INTERNAL_YN` (VARCHAR2) – Identifies an internal transaction code subgroup.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `FREQUENT_FLYER_YN` (VARCHAR2) – Indicates if the Sub Group may be eligible for membership points calculation.
- `GP_POINTS_REDEMPTION_YN` (VARCHAR2) – HYATT mode: Identifies if the transaction code is eligible for Membership Points redemption.
- `TC_GROUP` (VARCHAR2) **NOT NULL** – The name of the Group that this Sub-Group belongs to.
- `TC_SUBGROUP` (VARCHAR2) **NOT NULL** – The name of the Sub-Group that this record applies to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESULT_INCLUDED_IN_SUM_ARRAY` (VARCHAR2) – Three characters representing S1, S2, S3. If any of these checked in the screen, it would be 1 else it would be 0 in the column population.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TC$_SUBGROUPS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TC$_SUBGROUPS.TC_GROUP **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.RESORT **constraint** OPERA.TC$_SUBGROUPS.RESORT (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_SUBGROUP **constraint** OPERA.TC$_SUBGROUPS.TC_SUBGROUP (confidence 0.9)
- OPERA.TRX$_CODES.RESORT **constraint** OPERA.TC$_SUBGROUPS.RESORT (confidence 0.9)
- OPERA.TRX$_CODES.TC_GROUP **constraint** OPERA.TC$_SUBGROUPS.TC_GROUP (confidence 0.9)
- OPERA.TRX$_CODES.TC_SUBGROUP **constraint** OPERA.TC$_SUBGROUPS.TC_SUBGROUP (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_GROUP **constraint** OPERA.TC$_SUBGROUPS.TC_GROUP (confidence 0.9)