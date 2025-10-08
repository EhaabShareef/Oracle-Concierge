# OPERA.GUEST$_LOOKUP

## Columns
- `COMM_NAME` (VARCHAR2) – Company name
- `LOOKUP_SEQ_ID` (NUMBER) **NOT NULL** – Internal id
- `LOOKUP_REQUEST_ID` (VARCHAR2) **NOT NULL** – Internal id
- `MEMBERSHIP_NO` (VARCHAR2) **NOT NULL** – Membership number for the membership type
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type
- `MEMBERSHIP_LEVEL` (VARCHAR2) **NOT NULL** – Membership level for the guest
- `MPCODE` (VARCHAR2) – Market program code
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `LAST_NAME` (VARCHAR2) – Last name of the guest
- `FIRST_NAME` (VARCHAR2) – First name of the guest
- `MIDDLE_INITIAL` (VARCHAR2) – Middle initial of the guest
- `PREF_NAME` (VARCHAR2) – Guest Title.
- `BUSINESS_TITLE` (VARCHAR2) – Job title for the guest
- `HOME_OR_BUSINESS_FLAG` (VARCHAR2) – Address type (home, business)
- `ADDRESS_1` (VARCHAR2) – First line of the address
- `ADDRESS_2` (VARCHAR2) – Second line of the guest address
- `CITY` (VARCHAR2) – City of the guest
- `STATE` (VARCHAR2) – State of the guest
- `ZIP_CODE` (VARCHAR2) – Zip code of the guest
- `COUNTRY` (VARCHAR2) – Country of the guest
- `HOME_PHONE` (VARCHAR2) – Home phone number for the guest
- `BUSINESS_PHONE` (VARCHAR2) – Business phone number
- `BUSINESS_EXT` (VARCHAR2) – Business phone number extension
- `PASSPORT_NUMBER` (VARCHAR2) – Guest passport number
- `COUNTRY_BIRTH` (VARCHAR2) – Country the guest was born in
- `COUNTRY_CITIZEN` (VARCHAR2) – Citizenship of the guest
- `COUNTRY_PASSPORT` (VARCHAR2) – Country issued passport
- `CC_NO` (VARCHAR2) – Credit Card Number.
- `CC_TYPE` (VARCHAR2) – Type of the credit card (Visa, Mastercard, etc.)
- `CC_EXPIRATION_DATE` (DATE) – Credit card expiration date
- `SET_NUMBER` (VARCHAR2) – Account number
- `SPG_MILEAGE` (NUMBER) – SPG mileage
- `SPG_BALANCE` (NUMBER) – SPG balance
- `SPG_STATUS` (VARCHAR2) – SPG status
- `SPG_STATUS_DESC` (VARCHAR2) – SPG status description
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `CRS_NAMEID` (NUMBER) – The unique identifier of the CRS
- `CPI_NUMBER` (NUMBER)
- `CC_EXPIRATION_DATE_STR` (VARCHAR2) – Encrypted credit card expiration date.
- `TMP_CCN` (VARCHAR2) – Temporary Credit Card number.
- `TMP_EDS` (VARCHAR2) – Temporary Expiry Date.
- `CREDIT_CARD_ID` (NUMBER) – Credit Card ID.
- `SUITE_NIGHT_AWARDS_BALANCE` (NUMBER) – Awards Balance representing number of nights.
- `LOYALTY_SEGMENTS` (VARCHAR2) – Comma separated list of loyalty segment codes.
- `ALT_LAST_NAME` (VARCHAR2) – Alternate Last name of the guest.
- `ALT_FIRST_NAME` (VARCHAR2) – Alternate First name of the guest.
- `ALT_MIDDLE_INITIAL` (VARCHAR2) – Alternate Middle initial of the guest.
- `ALT_PREF_NAME` (VARCHAR2) – Alternate Guest Title.
- `YTD_STAYS` (NUMBER) – Number of stays year to date shown on the lookup result screen.
- `YTD_NIGHTS` (NUMBER) – Number of nights year to date shown on the lookup result screen.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `LANGUAGE_CODE` (VARCHAR2) – Preferred language for the guest
- `CURRENCY_CODE` (VARCHAR2) – Currency code
- `EMAIL_ADDRESS` (VARCHAR2) – Email address of the guest
- `EMAIL_PREF_CODE` (VARCHAR2) – User preference email language code
- `ALT_LANGUAGE_CODE` (VARCHAR2) – Any language code configured as "Member Enrollment / Lookup Alt. Language".

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_LOOKUP_COMM_PREF.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)
- OPERA.GUEST_LOOKUP_PHONE.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)
- OPERA.GUEST_LOOKUP_ADDRESS.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)
- OPERA.GUEST_LOOKUP_PREF.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)