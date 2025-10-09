# OPERA.GUEST_LOGIN_DOMAINS

## Columns
- `DOMAIN_CODE` (VARCHAR2) **NOT NULL** – Domain Code.
- `DOMAIN_NAME` (VARCHAR2) – Name of the domain.
- `CHAIN_CODE` (VARCHAR2) – Chain code it is linked to.
- `IFC_YN` (VARCHAR2) – Controlled by interface yes(Y) or no(N).
- `DATABASE_ID` (VARCHAR2) – Database if that controls the domain.
- `INSERT_DATE` (DATE) – Date the record was created.
- `INSERT_USER` (NUMBER) – User which created the record.
- `UPDATE_DATE` (DATE) – Last date the record was updated.
- `UPDATE_USER` (NUMBER) – Last user which updated the record.
- `DEFAULT_YN` (VARCHAR2) – There will be always one default domain.

## Synonyms
- opera (weight 4.789999999999991)