# OPERA.OVOS_FRACTIONAL_OWNERS_USERS

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `PROFILE_TYPE` (VARCHAR2) **NOT NULL** – Type of owner/user. PO=Primary Owner, CO=Co-Owner, FF=Friends/Family.
- `RELATION` (VARCHAR2) – Relation to Primary Owner.
- `REVENUE_SHARE` (NUMBER) – % Rental Revenue Share for Owner/Co-Owner.
- `COMMISSION_SHARE` (NUMBER) – % of total Commission paid by Owner/Co-Owner.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `REPEAT_END_DATE` (DATE) – Date this record stops repeating.
- `RANGE` (VARCHAR2) – X_Y -  where X is position in the defined repeat cycle and Y is number of repeat cycle(days/weeks/months) as defined on the contract
- `EXPIRE_YN` (VARCHAR2) – Indicates Temporary Auth User. Temporary Auth User will be deleted during the Night Audit after Temporary Auth User Reservation C/O.
- `ACCOUNT_CODE` (NUMBER) – Internal ID of an Owner Account where contract related financial activities will be handled for the Owner.
- `BEGIN_DATE` (DATE) **NOT NULL** – Begin date of Fractional Ownership
- `END_DATE` (DATE) – End date of Fractional Ownership
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Owner Contract ID.
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID of the Owner/Co-Owner/Authorized User.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_FRACTIONAL_OWNERS_USERS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_FRACTIONAL_OWNERS_USERS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)