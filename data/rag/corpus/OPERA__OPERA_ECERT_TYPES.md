# OPERA.OPERA_ECERT_TYPES

## Columns
- `CERT_CODE` (VARCHAR2) **NOT NULL** – Key to identify the code.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership Type to which the certificate is linked to.
- `AWARD_TYPE` (VARCHAR2) – Award type to which the certificate is linked to.
- `PROMOTION_CODE` (VARCHAR2) – Promotion code to which certificate is attached to.
- `RESORT` (VARCHAR2) – Property code to which certificate is attached to.
- `SHORT_DESCRIPTION` (VARCHAR2) – Description about the certificate.
- `LONG_DESCRIPTION` (VARCHAR2) – Long description about the certificate.
- `EXPIRY_MONTHS` (NUMBER) – No of months to expire.
- `RESERVATION_CERT_YN` (VARCHAR2) – Indicates if certificate is to be used against reservation or not.
- `VALUE` (NUMBER) – Value of the certificate for the Guest.
- `COST` (NUMBER) – Cost of certificate.
- `CERT_LABEL` (VARCHAR2) – Label for the certificate.
- `OWS_CONSUMED_YN` (VARCHAR2) – Indicates if web certificate can be consumed in OWS.
- `PMS_CONSUMED_YN` (VARCHAR2) – Indicates if web certificate can be consumed in PMS.
- `CERTIFICATE_NO_PREFIX` (VARCHAR2) – Any prefix that needed to be appended.
- `BEGIN_DATE` (DATE) – Issue Begin Date.
- `END_DATE` (DATE) – Issue End Date.
- `SCOPE` (VARCHAR2) – Scope of E-cert: Chain/Property
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user ID who updated the record.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `WEB_ALLOWED_YN` (VARCHAR2) – Allowed from WEB
- `GROUP_CODE` (VARCHAR2) – Group Code of E-Certificate Type for reporting purpose.
- `CANCEL_ALLOWED_YN` (VARCHAR2) – Flag that identify if cancel is allowed or not.
- `GEN_IN_LIEU_CERT_YN` (VARCHAR2) – Flag that identify if in lieu of certificate is generate or not.
- `EXTEND_NO_OF_TIMES` (NUMBER) – Number of times ecertificate can be extended.
- `VOUCHER_BENEFIT_CODE` (VARCHAR2) – Voucher benefit code attached to the certificate.
- `EXPIRY_DATE` (DATE) – Expiration Date
- `INSERT_USER` (NUMBER) **NOT NULL** – The user ID who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `CERTIFICATE_NO_GEN_FORMAT` (VARCHAR2) – Format for Random Number Generation option. 'N' :Numbers, 'U'  :  upper case alpha characters only, 'X'  :  any alpha-numeric characters (upper).
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `VERIFY_CERT_NO_YN` (VARCHAR2) – Specify if the certificate no verification is reqired at time of consumption or not.

## Synonyms
- opera (weight 4.789999999999991)