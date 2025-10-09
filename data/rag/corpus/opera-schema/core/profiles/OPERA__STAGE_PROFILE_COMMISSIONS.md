# OPERA.STAGE_PROFILE_COMMISSIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property ID for the Profile.
- `COMMISSION_PLAN_CODE` (VARCHAR2) **NOT NULL** – Code for the commission for Travel Agent.
- `MF_COMMISSION_CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency used for the bank account to find Id for the Account refers to Table Bank_account.
- `COMMISSION_RESORT` (VARCHAR2) **NOT NULL** – Property code to which the commission belongs.
- `INACTIVE_DATE` (DATE) – Date the record was inactivated.
- `VALID_YN` (VARCHAR2) – Valid Profile or Suspended.
- `ERROR_DESC` (VARCHAR2) – Stage Profile Error Description.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Property Name ID for the Profile.

## Synonyms
- opera (weight 4.789999999999991)