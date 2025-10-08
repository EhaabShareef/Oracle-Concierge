# OPERA.OBI_SIZING_HDR

## Columns
- `SIZING_ID` (NUMBER) **NOT NULL** – Internal Key Sequence ID.
- `START_DATE` (DATE) **NOT NULL** – Start Date of data to be used for the sizing test.
- `END_DATE` (DATE) **NOT NULL** – End Date of data to be used for the sizing test.
- `STATUS` (VARCHAR2) **NOT NULL** – Current Status of the sizing test.
- `COMMENTS` (VARCHAR2) – Comments regarding the current test operation.
- `ERROR_DESC` (VARCHAR2) – Latest Error description regarding this test.
- `ERROR_CODE` (VARCHAR2) – Latest Error Code.
- `ENV_TYPE` (VARCHAR2) – Type of Opera Environment such as PMS single property/ multiproperty, ORS or ORS interfaced to PMS.
- `EST_DATAMART_SIZE` (NUMBER) – Total Estimated Datamart Size.
- `EST_TABLESPACE_SIZE` (NUMBER) – Total Estimated BI Tablespace Size.
- `EST_TEMPSEG_SIZE` (NUMBER) – Total Estimated Tempseg Tablespace size.
- `INSERT_USER` (NUMBER) **NOT NULL** – ID of the user who inserted this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – ID of the user who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.

## Synonyms
- opera (weight 4.789999999999991)