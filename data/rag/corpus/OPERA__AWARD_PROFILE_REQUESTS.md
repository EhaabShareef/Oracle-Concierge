# OPERA.AWARD_PROFILE_REQUESTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL**
- `CERTIFICATE_NUMBER` (VARCHAR2) – Certificate Number
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID
- `MEMBERSHIP_NO` (VARCHAR2) – MRW number
- `STATUS` (VARCHAR2) – Possible values: [A]=Available, [I]=In Use.
- `AWARD_CODE` (VARCHAR2) – Award Category
- `EXPIRE_DATE` (DATE)
- `IS_GIFT` (VARCHAR2) **NOT NULL** – Indicates if the certicate is a gifted certificate or not. Can be Y and N
- `HOTEL_CATEGORY` (VARCHAR2) – Indicates the lowest hotel category for which the certificate is valid
- `IS_CATEGORY_VALID` (VARCHAR2) – Indicates whether the category of certificate is valid or not for this resort
- `SOURCE_TYPE` (VARCHAR2) – MRW : From MRW MAN:Entered manually
- `ORDER_BY` (NUMBER) – Indicates the order in which the certificates received from MRW
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `AWARD_TYPE` (VARCHAR2) – Can be P (Paper) or E (E-Certificate).
- `DESCRIPTION` (VARCHAR2) – Description for the e-certificate.
- `NIGHTS` (NUMBER) – Award Nights
- `MASTER_CERTIFICATE_NUMBER` (VARCHAR2)
- `INSTANT_REDEMPTION_YN` (VARCHAR2) – Indicates if the award is an Instant Redemption award.
- `RESERVATION_CERTIFICATE_TYPE` (VARCHAR2) – [R]eward, [I]ncentive.
- `REWARD_CERTIFICATE_TYPE` (VARCHAR2) – [RE]=Regular Certificate, [SA]=Stay Anytime Certificate, [PS]=Point Saver Certificate
- `CERTIFICATE_NUMBER_CHAR` (VARCHAR2)
- `CRS_HOTEL_CODE` (VARCHAR2) – Hotel Code of the CRS application that this certificate belongs to.
- `CRS_CONFIRMATION_NUMBER` (VARCHAR2) – Confirmation Number given by a CRS application for this reservation.
- `POINTS_COST` (NUMBER) – No. of points used to order this award.
- `FBA_YN` (VARCHAR2) – Indicates if  this certificate is a Flexible Benefit Award certificate.
- `FBA_STATUS` (VARCHAR2) – Valid Values are: [O]rdered, [A]ttached, [P]osted, [S]ettled, [R]eimbursed
- `FBA_MONETARY_VALUE` (NUMBER) – Maximum allowed value for this award.
- `FBA_AMOUNT` (NUMBER) – Posting Amount (and the amount which was used when searching  for and ordering the award).
- `FBA_POSTED_AMOUNT` (NUMBER) – Amount that was posted to the guest folio.
- `FBA_REIMBURSEMENT_DATE_TIME` (DATE) – System Date / Time of reimbursement.
- `PAID_UPGRADE_YN` (VARCHAR2) – Indicates if this certificate was ordered using the "Paid Upgrade" option in the E-Certs screen.
- `FBA_POSTING_BUSINESS_DATE` (DATE) – Business Date of the posting within the guest folio.
- `FBA_SETTLEMENT_BUSINESS_DATE` (DATE) – Business Date of settlement, usually done by the End of Day process.
- `FBA_REIMBURSE_BUSINESS_DATE` (DATE) – Business Date of reimbursement.
- `FBA_POSTING_TRX_NO` (NUMBER) – Links to FINANCIAL_TRANSACTIONS.TRX_NO
- `FBA_BILL_GENERATION_DATE` (DATE) – Bill generation date of FBA certificate postings.
- `FBA_BILL_NO` (NUMBER) – Bill Number generated during the settlement in cashiering.
- `FBA_POSTING_DATE_TIME` (DATE) – System Date / Time of the posting within the guest folio.
- `FBA_SETTLEMENT_DATE_TIME` (DATE) – System Date / Time of settlement, usually done by the End of Day process.
- `RESV_NAME_ID` (NUMBER) – Reservation name Id. Will be null when the award isnt attached to a reservation.
- `FBA_REIMBURSED_AMOUNT` (NUMBER) – Amount reimbursed by Marriott Awards to the Hotel.

## Synonyms
- opera (weight 4.789999999999991)