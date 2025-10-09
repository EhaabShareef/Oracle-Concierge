# OPERA.AUTHORIZER$_GROUPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `AUTH_GROUP_CODE` (VARCHAR2) **NOT NULL** – Authorizer group code.
- `RATE_CODE` (VARCHAR2) – Rate code assigned to this group code.
- `DESCRIPTION` (VARCHAR2) – Description of the group code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AUTHORIZER$_GROUP_DETAILS.RESORT **constraint** OPERA.AUTHORIZER$_GROUPS.RESORT (confidence 0.9)
- OPERA.AUTHORIZER$_GROUP_DETAILS.AUTH_GROUP_CODE **constraint** OPERA.AUTHORIZER$_GROUPS.AUTH_GROUP_CODE (confidence 0.9)