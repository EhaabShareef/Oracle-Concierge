# OPERA.OVOS_OWNERS_USERS

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Owner Contract ID.
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID of the Co owner/Authorized USer/Trust Corporation.
- `ADDRESS_ID` (NUMBER) – Contract Address ID of the Owner/Co owner.
- `REVENUE_SHARE` (NUMBER) – % Rental Revenue Share for Owner/Co-Owner.
- `COMMISSION_SHARE` (NUMBER) – % of total Commission paid by Owner/Co-Owner.
- `MODIFY_UNIT_YN` (VARCHAR2) – Whether Co-owner can modify unit or not.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `CURRENT_INVOICE_NO` (NUMBER) – Invoice where fees and revenue will be posted.
- `RELATION` (VARCHAR2) – Relation to Primary Owner.
- `EXPIRE_YN` (VARCHAR2) – Indicates Temporary Auth User. Temporary Auth User will be deleted during the Night Audit after Temporary Auth User Reservation C/O.
- `ACCOUNT_CODE` (NUMBER) – Internal ID of an Owner Account where contract related financial activities will be handled for the Owner.
- `GET_YN` (VARCHAR2) – Indicates if owner pays GET taxes.
- `TAT_YN` (VARCHAR2) – Indicates if owner pays TAT taxes.
- `PROFILE_TYPE` (VARCHAR2) **NOT NULL** – Type of owner/user. PO=Primary Owner,CO=Co-Owner,AC=Auth. Caller,FF=Friends/Family,SR=Special Rate user, CF=Caller and User,CS=Caller and Sp. User.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_OWNERS_USERS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_OWNERS_USERS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)
- OPERA.OVOS_OWNERS_USERS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)