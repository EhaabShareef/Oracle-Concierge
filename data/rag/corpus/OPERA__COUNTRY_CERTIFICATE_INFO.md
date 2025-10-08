# OPERA.COUNTRY_CERTIFICATE_INFO

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `COUNTRY_CODE` (VARCHAR2) **NOT NULL** – ISO Country Code of the Property.
- `CERTIFICATE_CATEGORY` (VARCHAR2) – Category of the certification.
- `CERTIFICATE` (VARCHAR2) – Certificate.
- `CERTIFICATE_NO` (VARCHAR2) – Software certification number.
- `ADDITIONAL_INFO` (VARCHAR2) – Additional information.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `IMAGE_NAME` (VARCHAR2) – Stores the image name to be shown as part of the localization tab.
- `APPLICATION` (VARCHAR2) – Application Name. It will be Null for OPERAV5 and OPERACLOUD for Opera Cloud Application 

## Synonyms
- opera (weight 4.789999999999991)