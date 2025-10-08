# OPERA.LDAP_CONFIGURATION

## Columns
- `CODE` (VARCHAR2) **NOT NULL** – LDAP Code.
- `LDAP_PROVIDER` (VARCHAR2) – LDAP provider type: ACTIVE DIRECTORY or ORACLE INTERNET DIRECTORY.
- `CONNECTION` (VARCHAR2) – Connection Info.
- `ADMIN_USER` (VARCHAR2) – Admin User.
- `ADMIN_PASSWORD` (VARCHAR2) – Admin User Password.
- `BASE_DN` (VARCHAR2) – Base DN for LDAP search.
- `DISPLAY_YN` (VARCHAR2) – Display LDAP system?
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `DOMAIN` (VARCHAR2) – Domain.
- `DESCRIPTION` (VARCHAR2) – Description of the LDAP system.
- `WARNING_YN` (VARCHAR2) – Issue warnings about soon to expire passwords ?
- `ORDER_BY` (NUMBER) – Display Sequence.

## Synonyms
- opera (weight 4.789999999999991)