# OPERA.STAGE_PROFILE_E_CERTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Internal property profile id.
- `VOUCHER_NO` (VARCHAR2) **NOT NULL** – Internal identifier Voucher No
- `CERT_CODE` (VARCHAR2) – Certificate Code
- `CERTIFICATE_NO` (VARCHAR2) – Certificate Number
- `MEMBERSHIP_TYPE` (VARCHAR2) – Type of membership
- `AWARD_TYPE` (VARCHAR2) – Type of Award
- `PROMOTION_CODE` (VARCHAR2) – Promotion Code
- `ECERT_RESORT` (VARCHAR2) – Certificate property code
- `SHORT_DESCRIPTION` (VARCHAR2) – Short description
- `EXPIRY_DATE` (DATE) – Expiration date
- `RESERVATION_CERT_YN` (VARCHAR2) – Reservation Certificate
- `VALUE` (NUMBER) – Value of the certificate for the Guest.
- `COST` (NUMBER) – Cost of certificate.
- `CERT_LABEL` (VARCHAR2) – Label for the certificate.
- `RESORT_CONSUMED` (VARCHAR2) – Property where certificate was consumed for.
- `CONSUMED_AT` (VARCHAR2) – Consumed at Property, OCIS, WEB or third party.
- `CONSUMER_LAST_NAME` (VARCHAR2) – Last name of the person who consumed the certificate.
- `CONSUMPTION_DATE` (DATE) – Date the certificate was consumed.
- `CONSUMPTION_USER_NAME` (VARCHAR2) – Application user who created the consumption.
- `USER_NOTES` (VARCHAR2) – Any notes on the certificate entered at time of consumption.
- `OCIS_CURRENCY_CODE` (VARCHAR2) – Currency code in OCIS.
- `STATUS` (VARCHAR2) – Status of the certificate.
- `PRINT_STATUS` (VARCHAR2) – Print Status of the certificate.
- `OWS_CONSUMED_YN` (VARCHAR2) – Indicates if web certificate can be consumed in OWS.
- `PMS_CONSUMED_YN` (VARCHAR2) – Indicates if web certificate can be consumed in PMS.
- `FOR_CHAIN_CODE` (VARCHAR2) – Chain for which e-certificate is issued.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `VERIFY_CERT_NO_YN` (VARCHAR2) – Specify if the certificate no verification is reqired at time of consumption or not.
- `ISSUE_TYPE` (VARCHAR2) – Type of process issueing the certificate. Valid values are Assigned (A),Opt In (O) and Purchased (P).
- `AWARD_POINTS` (NUMBER) – Award Points if any in case of certificate use membership award.
- `CONSUMPTION_REF_TYPE` (VARCHAR2) – Reference type like in case of reservation it will be PMS / ORS resv no
- `CONSUMPTION_LEG_NO` (VARCHAR2) – Leg no in case of Opera reservation.
- `AUTH_CODE` (VARCHAR2) – Authorization code for consumption.
- `RESV_NAME_ID` (NUMBER) – Internal Reservation number.
- `SERVICE_DATE` (DATE) – Date on which the service is due(Arrival date in case of reservation).
- `CANCEL_REQUEST_DATE` (DATE) – Date on which the cancelation was requested.
- `CONSUMPTION_LOCATION_TYPE` (VARCHAR2) – Consumption Location Type. Possible values: Spa, F&B, etc.
- `CONSUMER_MIDDLE_NAME` (VARCHAR2) – Middle name of the person who consumed the certificate.
- `CONSUMER_EMAIL` (VARCHAR2) – Email of the person who consumed the certificate.
- `LONG_DESCRIPTION` (VARCHAR2) – Long description
- `CONSUMER_FIRST_NAME` (VARCHAR2) – First name of the person who consumed the certificate.
- `CONSUMPTION_REF_NO` (VARCHAR2) – Any reference like reservation no etc against which the certificate was consumed.

## Synonyms
- opera (weight 4.789999999999991)