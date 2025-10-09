# OPERA.CTAX_IT_STATS_ACC_GST

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this records belong to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID.
- `PARENT_RESV_NAME_ID` (NUMBER) – Parent Reservation Name ID.
- `NATIONALITY` (VARCHAR2) – Nationality.
- `STATE` (VARCHAR2) – State Code.
- `CITY_TAX_AMT` (NUMBER) – City Tax amount for the business date.
- `EXEMPTION_CODE_ORG` (VARCHAR2) – Original City Tax Exemption Code.
- `CITY_TAX_AMT_ORG` (NUMBER) – Original City Tax Amount for the business date.
- `ID_NUMBER` (VARCHAR2) – ID Number of the profile.
- `ID_TYPE` (VARCHAR2) – ID Type of the profile.
- `ID_COUNTRY` (VARCHAR2) – ID Country Code.
- `ID_DATE` (DATE) – ID issued date.
- `ID_PLACE` (VARCHAR2) – ID issued place.
- `BLOCK_ID` (NUMBER) – Block ID.
- `GROUP_ID` (NUMBER) – Group ID.
- `PARTY_CODE` (NUMBER) – Party Code,
- `GROUP_MASTER` (VARCHAR2) – UDFC19 value.
- `PRIVACY1` (VARCHAR2) – Indicates if a mailing list must be sent to the guest.
- `PRIVACY2` (VARCHAR2) – Stores the market_research_yn column on the profile.
- `PRIVACY3` (VARCHAR2) – Stores third_party_yn column on profile.
- `PRIVACY4` (VARCHAR2) – currently stores null.
- `PRIVACY5` (VARCHAR2) – currently stores null.
- `ROOM` (VARCHAR2) – Room Number.
- `CO_TIME` (VARCHAR2) – Check out time.
- `PHONE` (VARCHAR2) – Phone Number.
- `FAX` (VARCHAR2) – Fax Number.
- `EMAIL` (VARCHAR2) – Email Address.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business Date.
- `COUNTRY` (VARCHAR2) – Country Code.
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID.
- `EXEMPTION_CODE` (VARCHAR2) – City Tax Exemption Code.
- `FLAG_POSTED` (VARCHAR2) – Stores 1 if the length of stay is less than "APPLICABLE_NIGHTS" otherwise it stores 0.

## Synonyms
- opera (weight 4.789999999999991)