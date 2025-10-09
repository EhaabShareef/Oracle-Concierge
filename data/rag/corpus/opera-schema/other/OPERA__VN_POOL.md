# OPERA.VN_POOL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `POOL#` (NUMBER) **NOT NULL** – Virtual Pool Number.
- `POOL_NAME` (VARCHAR2) **NOT NULL** – Virtual Pool Name, for example Telephone, Fax, Modem etc.
- `ACTIVE_YN` (VARCHAR2) **NOT NULL** – Indicates whether the virtual pool is configured to be active or not. Takes Y/N.
- `POOL_TYPE` (VARCHAR2) **NOT NULL** – Indicates the nature of the virtual pool...Viz. Room or Guest based.
- `ASSIGNMENT_REQUIRED` (VARCHAR2) **NOT NULL** – Indicates whether the virtual pool selection requires an assignment of a virtualnumber. Takes Y/N.
- `ASSIGNMENT_RULE` (NUMBER) **NOT NULL** – Indicates the assignment rule. Takes values 0,1 and 2.  0 - do not assign <not available if assignment required is set to Y>. 1 - auto assign   2 - prompt to assign.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_VN_POOL.RESORT **constraint** OPERA.VN_POOL.RESORT (confidence 0.9)
- OPERA.ROOM_VN_POOL.POOL# **constraint** OPERA.VN_POOL.POOL# (confidence 0.9)
- OPERA.VN_POOL_DETAILS.RESORT **constraint** OPERA.VN_POOL.RESORT (confidence 0.9)
- OPERA.VN_POOL_DETAILS.POOL# **constraint** OPERA.VN_POOL.POOL# (confidence 0.9)