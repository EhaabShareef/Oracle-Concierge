# OPERA.APP_PERMISSION_DEPENDENCIES

## Columns
- `PARENT_PERMISSION` (VARCHAR2) **NOT NULL** – Parent Permission Code.
- `CHILD_PERMISSION` (VARCHAR2) **NOT NULL** – Child Permission Code.
- `GRANT_YN` (VARCHAR2) – Automatically grant child permission if parent permission is granted.
- `REVOKE_YN` (VARCHAR2) – Automatically revoke child permission if parent permission is revoked.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.APP_PERMISSION_DEPENDENCIES.PARENT_PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)
- OPERA.APP_PERMISSION_DEPENDENCIES.CHILD_PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)