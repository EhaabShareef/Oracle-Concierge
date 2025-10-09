# OPERA.AUTHORIZER$_GROUP_DETAILS

## Columns
- `AUTH_GROUP_CODE` (VARCHAR2) **NOT NULL** – Authorizer group code from Authorizer$_groups table.
- `TRX_CODE` (VARCHAR2) – Transaction code belonging to this authorizer group.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement ID belonging to this Authorizer group.
- `ARRANGEMENT_CODE` (VARCHAR2) – Arrangement Code belonging to this authorizer group.
- `CREDIT_LIMIT` (NUMBER) – Total credit limit for this group_header_id.
- `OCCURRENCE_LIMIT` (NUMBER) – Per instance limit for this group_header_id.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `GROUP_HEADER_ID` (NUMBER) **NOT NULL** – Group header ID used to assign transaction or arrangement codes to different limit groups

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AUTHORIZER$_GROUP_DETAILS.RESORT **constraint** OPERA.AUTHORIZER$_GROUPS.RESORT (confidence 0.9)
- OPERA.AUTHORIZER$_GROUP_DETAILS.AUTH_GROUP_CODE **constraint** OPERA.AUTHORIZER$_GROUPS.AUTH_GROUP_CODE (confidence 0.9)