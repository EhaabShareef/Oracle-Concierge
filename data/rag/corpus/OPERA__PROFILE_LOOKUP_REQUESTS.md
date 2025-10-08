# OPERA.PROFILE_LOOKUP_REQUESTS

## Columns
- `NAME_CODE` (VARCHAR2) – Name Code  to lookup.
- `NAME` (VARCHAR2) – Company name / last name  to lookup.
- `FIRST_NAME` (VARCHAR2) – First name  to lookup.
- `CITY` (VARCHAR2) –  City to lookup.
- `STATE` (VARCHAR2) – State  to lookup.
- `ZIP_CODE` (VARCHAR2) – Zipcode  to lookup.
- `COMMUNICATION` (VARCHAR2) – Email, phone, fax etc  to lookup.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type.
- `MEMBERSHIP_NUMBER` (VARCHAR2) – Membership number.
- `LEGAL_COMPANY` (VARCHAR2) – Legal company.
- `KEYWORD_TYPE` (VARCHAR2) – Keyword type.
- `KEYWORD` (VARCHAR2) – Keyword.
- `LOGIN_USER_NAME` (VARCHAR2) – Logged in user name who did the lookup.
- `INSERT_DATE` (DATE) – Date the record was created.
- `INSERT_USER` (NUMBER) – User id who created the record.
- `RELATIONSHIP_LIST_FLG` (VARCHAR2) – Type of relationships requested. Valid values are NONE,ALL,GLOBAL,NEXT_LEVEL
- `RELATIONSHIP_TYPE` (VARCHAR2) – Type of relationship requested.
- `RELATED_TO_NAME_TYPE` (VARCHAR2) – Profile type of related profiles.
- `RELATED_TO_NAME_CODE` (VARCHAR2)
- `RELATED_TO_NAME` (VARCHAR2)
- `RELATED_TO_NAME_FIRST` (VARCHAR2)
- `RELATED_FR_HOST_NAME_ID` (VARCHAR2) – Host name id of the parent profile.
- `RELATED_FR_CLIENT_NAME_ID` (VARCHAR2) – Client name id of the parent profile.
- `MAX_REC_RETURNED` (NUMBER) – Maximum number of records returned.
- `EXT_ACCNAME_YN` (VARCHAR2) – Flag to indicate for searching on extended account name search.
- `ACCOUNT_TYPE` (VARCHAR2) – Account type for profile lookup.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) – Property code.
- `NAME_TYPE` (VARCHAR2) – Name type to lookup.
- `REQUEST_ID` (NUMBER) **NOT NULL** – Request id. Internal primary key.
- `COUNTRY_CODE` (VARCHAR2) – Country code to lookup.

## Synonyms
- opera (weight 4.789999999999991)