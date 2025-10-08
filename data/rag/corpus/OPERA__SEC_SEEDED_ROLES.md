# OPERA.SEC_SEEDED_ROLES

## Columns
- `ROLE_LEVEL` (VARCHAR2) **NOT NULL** – A flag identifying the level of the role, either [S]upport, [C]hain or [P]roperty.
- `ROLE` (VARCHAR2) **NOT NULL** – The code of the seeded role.
- `DISPLAY_NAME` (VARCHAR2) **NOT NULL** – The name of the seeded role.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – The description of the seeded role.
- `ABBR` (VARCHAR2) **NOT NULL** – The abbreviation of the seeded role.
- `VIEWABLE_YN` (VARCHAR2) **NOT NULL** – It determines if the seeded role is viewable.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SEC_SEEDED_ROLES_PERM.ROLE_LEVEL **constraint** OPERA.SEC_SEEDED_ROLES.ROLE_LEVEL (confidence 0.9)
- OPERA.SEC_SEEDED_ROLES_PERM.ROLE **constraint** OPERA.SEC_SEEDED_ROLES.ROLE (confidence 0.9)