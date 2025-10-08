# OPERA.MEMBER_CARD_REG_FEE

## Columns
- `FEE_REC_ID` (NUMBER) **NOT NULL** – ID that indentify the record.
- `MEMBER_CARD_REG_CODE` (VARCHAR2) – Links to MEMBER_CARD_REG table.
- `PAYMENT_DATE` (DATE) – Date of the payment
- `SOURCE_TYPE` (VARCHAR2) – Type of source, CRO, PROPERTY, WEB,IMPORT,IFC,OTHERS.
- `SOURCE` (VARCHAR2) – Source code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Type of the Membership.
- `ORIG_MEMBERSHIP_LEVEL` (VARCHAR2) – Original level of this Membership Type.
- `FINAL_MEMBERSHIP_LEVEL` (VARCHAR2) – Final level of this Membership Type.
- `ORIG_EXPIRATION_DATE` (DATE) – Original expiration date of the Card.
- `FINAL_EXPIRATION_DATE` (DATE) – Final expiration date of the Card.
- `FEE_CODE` (VARCHAR2) **NOT NULL** – Key to identify fee.
- `FEE_AMOUNT` (NUMBER) **NOT NULL** – Amount of fee to be charged in central currency.
- `CENTRAL_CURRENCY_CODE` (VARCHAR2) – Central currency code.
- `PAYMENT_COMMENTS` (VARCHAR2) – Payment comments.
- `CREDIT_CARD_TYPE` (VARCHAR2) – The type of credit card.
- `PAYMENT_TYPE` (VARCHAR2) – Payment Method (User Defined Type, links to CREDIT$_CARD.CARD_TYPE )
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `MEMBERSHIP_ID` (NUMBER) – Membership ID to link to membership record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `MEMBER_CARD_REG_ACTION` (VARCHAR2) – Indicates what action type is requested. New Enrollment (ENROLL), Renewal (RENEW), Upgrade (UPGRADE), downgrade (DOWNGRADE) , Re-Issue Card (Re-Issue).

## Synonyms
- opera (weight 4.789999999999991)