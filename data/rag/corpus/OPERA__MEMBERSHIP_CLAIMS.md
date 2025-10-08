# OPERA.MEMBERSHIP_CLAIMS

## Columns
- `MEMBERSHIP_CLAIM_ID` (NUMBER) **NOT NULL** – Primary key.
- `CLAIM_DATE` (DATE) **NOT NULL** – Date claim was posted in the database.
- `REPLY_BY_DATE` (DATE) – Date when the user gets a response to his/her claim.
- `RECORD_TYPE` (VARCHAR2) – Type of transaction for the claim (stay, restaurant).
- `RESORT` (VARCHAR2) – Property were the claim originated.
- `PMS_RESV_NO` (VARCHAR2) – Property confirmation number.
- `CRS_BOOK_NO` (VARCHAR2) – CRS confirmation number.
- `CLAIM_STATUS` (VARCHAR2) – Status of the claim.
- `ARRIVAL_DATE` (DATE) – Reservation arrival date.
- `DEPARTURE_DATE` (DATE) – Reservation departure date.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) – Membership number.
- `NAME_ID` (NUMBER) – Internal id to join the name table.
- `MEMBERSHIP_ID` (NUMBER) – Internal id to join the memberships table.
- `CALLER_NAME` (VARCHAR2) – name of the person who called.
- `CALLER_INFORMATION` (VARCHAR2) – Information about the caller.
- `COMMENTS` (VARCHAR2) – comments.
- `MEMBERSHIP_TRX_ID` (NUMBER) – Internal id join to membership transactions.
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Lat user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Last user that modified the record.
- `CLOSE_DATE` (DATE)
- `CLAIM_OWNER` (NUMBER)
- `CLAIM_TYPE` (VARCHAR2) – User Defined Claim Types
- `APPROVE_REJECT` (VARCHAR2) – Approve/Reject/None
- `CLAIM_SOURCE` (VARCHAR2) – Source of the Claim
- `CLAIM_ADJ_LIMIT_CODE` (VARCHAR2) – Claim adjustment limit code.
- `TOTAL_BASE_POINTS` (NUMBER) – Total award base points.
- `TOTAL_BONUS_POINTS` (NUMBER) – Total award bonus points.
- `TOTAL_MISC_POINTS` (NUMBER) – Total award misc points.
- `MEMBERSHIP_BASE_STAY` (NUMBER) – Tier base stay points.
- `MEMBERSHIP_BONUS_STAY` (NUMBER) – Tier bonus stay points.
- `MEMBERSHIP_BASE_NIGHTS` (NUMBER) – Tier base night points.
- `MEMBERSHIP_BASE_REVENUE` (NUMBER) – Tier bonus night points.
- `MEMBERSHIP_BONUS_REVENUE` (NUMBER) – Tier bonus revenue points.
- `CLAIM_ORIGIN` (VARCHAR2) – User defined origin of claim.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `MEMBERSHIP_BONUS_NIGHTS` (NUMBER) – Tier bonus nights points.

## Synonyms
- opera (weight 4.789999999999991)