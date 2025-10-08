# OPERA.EXT_SYSTEMS

## Columns
- `CODE` (VARCHAR2) **NOT NULL** – Code of the external system.
- `DISPLAY_YN` (CHAR) **NOT NULL** – Display external system Y/N.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `LOOKUP_YN` (VARCHAR2) **NOT NULL** – Flag to identify if the external system is capable of providing lookup functionality.
- `SYSTEM_TYPE` (VARCHAR2) – Type of interface associated with this system.
- `VALIDATE_LOGIN_URL` (VARCHAR2) – URL to validate Token for Login Requests.
- `SSO_EXTERNAL_VALIDATION_URL` (VARCHAR2) – Validation URL to activate external Web Pages.
- `EXTERNAL_URI` (VARCHAR2) – External identifier for EAS system.
- `NAME_LOOKUP_FIELDS` (VARCHAR2) – This field will store the list of profile lookup fields that will be displayed in the result form.
- `BATCH_BE` (VARCHAR2) – Flag to indicate that Business Events will be consolidated and processed.
- `SEQ_NO` (NUMBER) **NOT NULL** – Display sequence.
- `APP_USER_ID` (NUMBER) – Application User ID for the external system.
- `DESCRIPTION` (VARCHAR2) – Description of the external system.
- `PMS_TYPE` (VARCHAR2) – Used for OXI_HUB to identify the type of PMS system.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXT_SYSTEMS.APP_USER_ID **constraint** OPERA.APPLICATION$_USER.APP_USER_ID (confidence 0.9)
- OPERA.ACTION_TYPE_MAND_WHERE.EXT_SYSTEM_CODE **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)
- OPERA.EXT_SYSTEMS_SUBSCRIPTION.SUBSCRIBER **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.EXT_SYSTEM_CODE **constraint** OPERA.EXT_SYSTEMS.CODE (confidence 0.9)