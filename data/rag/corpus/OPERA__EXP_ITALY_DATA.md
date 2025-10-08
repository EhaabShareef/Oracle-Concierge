# OPERA.EXP_ITALY_DATA

> Table for temporarily storing data for Italian country-specific exports.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_STATUS` (VARCHAR2) – Actual reservation status.
- `ARRIVAL` (DATE) **NOT NULL** – Arrival date.
- `NIGHTS` (NUMBER) – Number of nights the reservation stayed.
- `GUEST_NAME` (VARCHAR2) – Guest last name.
- `GUEST_FIRST_NAME` (VARCHAR2) – Guest first name.
- `GENDER` (VARCHAR2) – Gender.
- `ENCRYPTED_BIRTH_DATE` (VARCHAR2) – Encrypted birth date.
- `TIPOALLOGGIATO` (VARCHAR2) – Type of stay.
- `BIRTH_COUNTRY` (VARCHAR2) – Country of birth.
- `NATIONALITY` (VARCHAR2) – Nationality.
- `BIRTH_PLACE` (VARCHAR2) – Place of birth.
- `ID_TYPE` (VARCHAR2) – Type of personal ID.
- `ID_COUNTRY` (VARCHAR2) – Coutnry that issued the personal ID document.
- `ID_PLACE` (VARCHAR2) – Place where the personal ID document was issued.
- `ROOM` (VARCHAR2) – Room number.
- `RESV_UDFC_SEARCH` (VARCHAR2) – User defined search field.
- `NAME_USAGE_TYPE` (VARCHAR2) – DG for the main guest, AG for any accompanying guests.
- `PARENT_RESV_NAME_ID` (NUMBER) – Internal ID of the parnet reservation in case of accompanying guest.
- `COUNTRY` (VARCHAR2) – Country of residence.
- `DAYUSE_YN` (VARCHAR2) **NOT NULL** – Day use reservation Y/N.
- `GROUP_MASTER` (VARCHAR2) – Group master reservation Y/N.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Internal business block ID.
- `GROUP_ID` (NUMBER) – Internal ID of the group master guest profile.
- `CITY` (VARCHAR2) – City.
- `ADDRESS` (VARCHAR2) – Address.
- `DEPARTURE` (DATE) – Departure date.
- `EXPORT_TYPE` (VARCHAR2) – Stores the Export Type used for Alloggiati and IST for ISTAT. Possible values: ALL, IST and TMP.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation ID.
- `NAME_ID` (NUMBER) **NOT NULL** – Profile ID.
- `BUSINESS_DATE` (DATE) **NOT NULL** – Business date.
- `ENCRYPTED_ID_NUMBER` (VARCHAR2) – Encrypted number of the personal ID document.
- `COMPUTED_RESV_STATUS` (VARCHAR2) – Calculated reservation status.

## Synonyms
- opera (weight 4.789999999999991)