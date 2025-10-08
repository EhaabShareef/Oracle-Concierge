# OPERA.STAGE_PROFILE_DOCUMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property ID for the Profile.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Property Name ID for the Profile.
- `DOCUMENT_RESORT` (VARCHAR2) **NOT NULL** – Property code to which the document belongs.
- `ID_NUMBER` (VARCHAR2) **NOT NULL** – Encrypted identification number.
- `ID_TYPE` (VARCHAR2) – Identification type, e.g: PASSPORT, DRIVING LICENSE, etc. after conversion.
- `S_ID_NUMBER` (VARCHAR2) – Encrypt upper Doc no.with no special characters.
- `ID_DATE` (DATE) – Identification Issued date.
- `ID_PLACE` (VARCHAR2) – The place where the ID was issued.
- `ID_COUNTRY` (VARCHAR2) – The country where the ID was issued
- `VALID_YN` (VARCHAR2) – Valid Profile or Suspended.
- `ERROR_DESC` (VARCHAR2) – Stage Profile Error Description.
- `INT_ID_TYPE` (VARCHAR2) **NOT NULL** – Identification type, e.g: PASSPORT, DRIVING LICENSE, etc. before conversion as it comes from the interface.
- `INACTIVE_DATE` (DATE) – Date the record was inactivated.
- `ID_EXPIRATION_DATE` (DATE) – Expiration date of the ID document.

## Synonyms
- opera (weight 4.789999999999991)