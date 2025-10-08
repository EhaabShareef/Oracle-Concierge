# OPERA.APP_PERMISSIONS

## Columns
- `PERMISSION` (VARCHAR2) **NOT NULL** – Internal Permission Code
- `PERMISSION_GROUP` (VARCHAR2) – Permission group name to which permission belongs to ( HOUSEKEEPING, RESERVATION etc.).
- `USED_IN_APP` (VARCHAR2) – Stores Appliction code for which this parameter is used. i.e. P (PMS), Q (QMS), S(SC), R(ORS) etc.
- `DESCRIPTION` (VARCHAR2) – Description of the permission.
- `INSERT_DATE` (DATE)
- `PERMISSION_DISPLAY` (VARCHAR2) **NOT NULL** – Permission Name displayed
- `ORDER_BY` (NUMBER) – Display Sequence
- `TRUSTEE_PERMISSION_YN` (VARCHAR2) – Indicates if this Permission is used in the Trustee Permission Assignment.
- `ASP_FLAG` (VARCHAR2) – Set of single character flags used to allow accessibility in ASP/Non ASP environments.
Valid values are any combination of:
    NULL - Equivalent to all valid values
     [A] - Allow in ASP Mode
     [N] - Allow in Non ASP Mode

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SEC_SEEDED_ROLES_PERM.PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP$_TRUSTEE_PERMISSION.PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP_GRANTED_PERMISSIONS.PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP_PERMISSION_DEPENDENCIES.PARENT_PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP_PERMISSION_DEPENDENCIES.CHILD_PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)