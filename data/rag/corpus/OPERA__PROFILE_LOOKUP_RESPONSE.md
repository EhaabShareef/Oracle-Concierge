# OPERA.PROFILE_LOOKUP_RESPONSE

## Columns
- `RESPONSE_REC_ID` (NUMBER) **NOT NULL** – Internal ID. Primary key.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Link to request.
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Link to database.
- `RESORT_NAME_ID` (VARCHAR2) – ID of the profile.
- `NAME_ID` (NUMBER) – ID of the profile in the external database.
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
- `EMAIL` (VARCHAR2) – Email address.
- `PRIMARY_PHONE` (VARCHAR2) – Primary phone number.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Primary membership type.
- `MEMBERSHIP_NUMBER` (VARCHAR2) – Primary membership number.
- `FREQUENT_FLYER_TYPE` (VARCHAR2) – Frequent flyer membership type.
- `FREQUENT_FLYER_NUMBER` (VARCHAR2) – Frequent flyer membership number.
- `ID_NUMBER` (VARCHAR2) – ID number in keywords.
- `RELATED_FR_HOST_NAME_ID` (VARCHAR2) – Host name ID of the parent profile.
- `RELATED_FR_CLIENT_NAME_ID` (VARCHAR2) – Client name ID of the parent profile.
- `RELATIONSHIP_TYPE` (VARCHAR2) – Type of relationship.
- `RELATIONSHIP_TYPE_LST` (VARCHAR2) – List of relationship types the profile is attached to.
- `REQUEST_PROFILE_FETCH_FLAG` (VARCHAR2) – Flag to indicate request for profile download. Valid values are [N]ot requested, Y =Requested , Fetch [D]one, Fetch profile [F]ailed.
- `FETCH_PROFILE_CLIENT_NAME_ID` (NUMBER) – Profile ID of the downloaded profile after download was successful.
- `FETCH_PROFILE_ERROR` (VARCHAR2) – Profile fetch error message if any.
- `ACCOUNT_TYPE` (VARCHAR2) – Account type for looked up profile.
- `PRIMARY_OWNER_DISPLAY_NAME` (VARCHAR2) – Display name of primary owner for looked up profile.
- `PRIMARY_OWNER_ID` (VARCHAR2) – Id of primary owner for looked up profile in the other system.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `PASSPORT` (VARCHAR2) – Passport number.
- `ID_TYPE` (VARCHAR2) – ID type on keywords.
- `COUNTRY_CODE` (VARCHAR2) – Country code.
- `LEGAL_COMPANY` (VARCHAR2) – Legal company name.
- `ROUTE_DATABASE_ID` (VARCHAR2) – Routed Link to database.  Each database link will be delimited by :
- `ACTIVE_YN` (VARCHAR2) – Indicates if the profile is active.

## Synonyms
- opera (weight 4.789999999999991)