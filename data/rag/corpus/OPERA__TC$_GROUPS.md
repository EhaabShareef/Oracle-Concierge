# OPERA.TC$_GROUPS

## Columns
- `TC_GROUP` (VARCHAR2) **NOT NULL** – The Name ( or Code ) of the Group that this record applies to. Part of Primary Key.
- `TCT_CLASS_TYPE1` (VARCHAR2) – Not Used.
- `TCT_CLASS_TYPE2` (VARCHAR2) – Not Used.
- `DESCRIPTION` (VARCHAR2) – Description of the Group that this record applies to.
- `TC_TRANSACTION_TYPE` (CHAR) **NOT NULL** – The Transaction Type to which this Group belongs.
- `CLASS_1_MANDATORY_YN` (VARCHAR2) – Not Used.
- `CLASS_2_MANDATORY_YN` (VARCHAR2) – Not Used.
- `RESULT_INCLUDED_IN_SUM_ARRAY` (VARCHAR2) – Three characters representing S1, S2, S3. If any of these checked in the screen, it would be 1 else it would be 0 in the column population.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `INTERNAL_YN` (VARCHAR2) – Identifies an internal transaction code group.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `IND_REVENUE_GP` (VARCHAR2) – Flag to indicate whether or not the Group that this record applies to is a Revenue Earning Group.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CLASS_RELATIONSHIPS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TRX_CLASS_RELATIONSHIPS.TC_GROUP_GENERATOR **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_GROUP **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TC$_SUBGROUPS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TC$_SUBGROUPS.TC_GROUP **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TC$_GROUPS.TCT_CLASS_TYPE2 **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)
- OPERA.TC$_GROUPS.TCT_CLASS_TYPE1 **constraint** OPERA.TRX_CLASS_TYPES.TCT_TYPE (confidence 0.9)