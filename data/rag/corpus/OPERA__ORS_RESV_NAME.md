# OPERA.ORS_RESV_NAME

## Columns
- `REQUEST_ID` (NUMBER) **NOT NULL** – Internal Use.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to Name Table.
- `NAME_TYPE` (VARCHAR2) – Name Type.
- `LAST_NAME` (VARCHAR2) – Last Name.
- `FIRST_NAME` (VARCHAR2) – First Name.
- `RESV_CONTACT_ID` (NUMBER) – Link to Reservation Contact profile.
- `BILLING_CONTACT_ID` (NUMBER) – Link to Billing contact profile.

## Synonyms
- opera (weight 4.789999999999991)