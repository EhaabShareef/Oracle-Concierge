# OPERA.SEC_SEEDED_ROLES_PERM

## Columns
- `ROLE` (VARCHAR2) **NOT NULL** – The code of the seeded role.
- `PERMISSION` (VARCHAR2) **NOT NULL** – The permission of the seeded role.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `ROLE_LEVEL` (VARCHAR2) **NOT NULL** – A flag identifying the level of the role, either [S]upport, [C]hain or [P]roperty.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SEC_SEEDED_ROLES_PERM.ROLE_LEVEL **constraint** OPERA.SEC_SEEDED_ROLES.ROLE_LEVEL (confidence 0.9)
- OPERA.SEC_SEEDED_ROLES_PERM.ROLE **constraint** OPERA.SEC_SEEDED_ROLES.ROLE (confidence 0.9)
- OPERA.SEC_SEEDED_ROLES_PERM.PERMISSION **constraint** OPERA.APP_PERMISSIONS.PERMISSION (confidence 0.9)