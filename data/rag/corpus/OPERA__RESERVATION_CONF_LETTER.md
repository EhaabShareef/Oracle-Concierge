# OPERA.RESERVATION_CONF_LETTER

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_CONF_LETTER_ID` (NUMBER) **NOT NULL** – Internal
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reservation number
- `TO_NAME_ID` (NUMBER) **NOT NULL** – Internal ID for the SEND_TO
- `MODULE_ID` (NUMBER) – Internal
- `SEND_TO` (VARCHAR2) **NOT NULL** – Name of the guest the confirmation is sent to
- `NO_OF_SUCCESSFUL_TRIES` (NUMBER) – Number of times the confirmation was successful
- `LAST_STATUS` (VARCHAR2) – Status of the confirmation
- `LAST_TIME_ATTEMPTED` (DATE) – Date and time the last confirmation was attempted
- `FAILURE_REASON` (VARCHAR2) – Reason for confirmation not printed
- `PERSONALIZE_TEXT` (VARCHAR2) – Additional text entered by the user to add to the confirmation
- `DESTINATION_ID` (VARCHAR2) – Depending on the destination this will be fax no , email id etc.
- `INSERT_USER` (VARCHAR2) **NOT NULL** – The user that created the record
- `UPDATE_USER` (VARCHAR2) **NOT NULL** – The user that modified the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `DML_SEQ_NO` (NUMBER) – Internal
- `ADDRESS_ID` (NUMBER)
- `FAX_ID` (NUMBER)
- `EMAIL_ID` (NUMBER)
- `FAX_LAST_STATUS` (VARCHAR2)
- `FAX_LAST_ATTEMPTED` (DATE)
- `FAX_SUCCESSFUL_TRIES` (NUMBER)
- `EMAIL_LAST_STATUS` (VARCHAR2)
- `EMAIL_LAST_ATTEMPTED` (DATE)
- `EMAIL_SUCCESSFUL_TRIES` (NUMBER)
- `CUSTOMIZE_YN` (VARCHAR2)
- `MOBILE_ID` (NUMBER)
- `SMS_LAST_STATUS` (VARCHAR2)
- `SMS_LAST_ATTEMPTED` (DATE)
- `SMS_SUCCESSFUL_TRIES` (NUMBER)
- `FROM_EMAIL` (VARCHAR2) – From E-Mail Address.
- `OPTIONAL_EMAIL` (VARCHAR2) – Optional E-Mail address for the confirmation to be sent to.
- `DESTINATION` (VARCHAR2) – This tells where the confirmation letter will go-->print server or fax server or email server etc.If NULL this implies PRINTER

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_CONF_LETTER.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_CONF_LETTER.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)
- OPERA.RESERVATION_CONF_LETTER.MODULE_ID **constraint** OPERA.APP$_MODULES.MODULE_ID (confidence 0.9)
- OPERA.RESERVATION_CONF_LETTER.TO_NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)