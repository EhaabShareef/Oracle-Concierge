# OPERA.AWARD_PROFILE_REQUESTS_LOG

> MARRIOTT only.

## Columns
- `LOG_ID` (NUMBER) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `NAME_ID` (NUMBER) **NOT NULL** – Profile Name ID.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `CRS_HOTEL_CODE` (VARCHAR2) – Hotel Code of the CRS application that this certificate belongs to.
- `CERTIFICATE_NUMBER` (VARCHAR2) **NOT NULL** – Certificate Number.
- `MASTER_CERTIFICATE_NUMBER` (VARCHAR2) – Master Certificate Number.
- `AWARD_CODE` (VARCHAR2) – Award Code.
- `INSTANT_REDEMPTION_YN` (VARCHAR2) – Indicates if the certificate is an Instant Redemption certificate.
- `FBA_YN` (VARCHAR2) – Indicates if  this certificate is a Flexible Benefit Award certificate.
- `PAID_UPGRADE_YN` (VARCHAR2) – Indicates if this certificate was ordered using the "Paid Upgrade" option in the E-Certs screen.
- `CERT_ACTION_ID` (NUMBER) **NOT NULL** – If a Certificate Action includes a Resv Cert and multiple Detail Certs, the entire set of rows will have the same CERT_ACTION_ID
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Action Type.
- `BUSINESS_DATE` (DATE) – Business Date of the activity.
- `INSERT_TS` (TIMESTAMP(6)) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `FAILURE_REASON` (VARCHAR2) – Contains the error message related to End Of Day Settlement Failures.
- `CRS_CONFIRMATION_NUMBER` (VARCHAR2) – Confirmation Number given by a CRS application for this reservation.

## Synonyms
- opera (weight 4.789999999999991)