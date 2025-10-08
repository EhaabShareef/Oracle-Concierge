# OPERA.MEMBER_CARD_REG_MATCHES

## Columns
- `MEMBER_CARD_REG_CODE` (VARCHAR2) **NOT NULL** – Key code that identify the record. Links to MEMBER_CARD_REG table.
- `OCIS_NAME_ID` (NUMBER) **NOT NULL** – Profile ID refered from Profile Table of ORS.
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Link to database.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MATCH_DESC` (VARCHAR2) – Description of the Profile Match.
- `MATCH_WEIGHT` (NUMBER) – Points used for Merging or Creating a New Profile.
- `RESORT_NAME_ID` (VARCHAR2) – ID of the profile.
- `NAME_TYPE` (VARCHAR2) – Name type.
- `NAME_CODE` (VARCHAR2) – Name code.
- `NAME` (VARCHAR2) – Name.
- `FIRST_NAME` (VARCHAR2) – First name.
- `ALTERNATE_NAME` (VARCHAR2) – Alternate name.
- `ALTERNATE_FIRST` (VARCHAR2) – Alternate first name.
- `ADDRESS1` (VARCHAR2) – Address line 1.
- `ADDRESS2` (VARCHAR2) – Address line 2.
- `CITY` (VARCHAR2) – City name.
- `STATE` (VARCHAR2) – State code.
- `ZIP_CODE` (VARCHAR2) – Postal Code.
- `COUNTRY_CODE` (VARCHAR2) – Country code.
- `EMAIL` (VARCHAR2) – Email address.
- `PRIMARY_PHONE` (VARCHAR2) – Primary phone number.
- `MEMBERSHIP_NUMBER` (VARCHAR2) – Primary membership number.
- `FREQUENT_FLYER_TYPE` (VARCHAR2) – Frequent flyer membership type.
- `FREQUENT_FLYER_NUMBER` (VARCHAR2) – Frequent flyer membership number.
- `GENDER` (VARCHAR2) – Indicates gender of Individual profile. Either (M)ale or F(emale).
- `PROCESSING_MESSAGE` (VARCHAR2) – Internal message about the processing the match.
- `NAME_ID` (NUMBER) – Name id of the local system.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ROUTE_DATABASE_ID` (VARCHAR2) – Routed Link to database.  Each database link will be delimited by :
- `MEMBERSHIP_TYPE` (VARCHAR2) – Primary membership type.

## Synonyms
- opera (weight 4.789999999999991)