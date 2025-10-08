# OPERA.NAME_PHONE

## Columns
- `PHONE_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `NAME_ID` (NUMBER) **NOT NULL** – The reference to the name that owns this phone.
- `PHONE_TYPE` (VARCHAR2) – The type of this phone number.
- `PHONE_ROLE` (VARCHAR2) **NOT NULL** – Role in which this phone type belongs to.
- `PHONE_NUMBER` (VARCHAR2) **NOT NULL** – The phone number for this record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `BEGIN_DATE` (DATE) – Not used.
- `ADDRESS_ID` (NUMBER) – Not used.
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary telephone number in the case of multiple phone numbers on a profile.
- `DISPLAY_SEQ` (NUMBER) – Order in which the phone numbers should be displayed.
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize with Laptop
- `INDEX_PHONE` (VARCHAR2)
- `EXTENSION` (VARCHAR2) – Telephone Extension.
- `EMAIL_FORMAT` (VARCHAR2) – Format type for email messages: HTML, PLAIN text.
- `SHARE_EMAIL_YN` (VARCHAR2) – Used for uploading the email to holidex if the value is Y.
- `DEFAULT_CONFIRMATION_YN` (VARCHAR2) – Phone_role to be used for default confirmation.
- `EMAIL_LANGUAGE` (VARCHAR2) – Optional language for e-mail.
- `MOBILE_AUDIO_KEY_YN` (VARCHAR2) – Marked as Y when the Phone Number/EMail Address is Opt In.
- `COUNTRY_DIALING_CODE` (NUMBER) – Numeric phone dialing prefix code for the country.
- `PHONE_COUNTRY_CODE` (VARCHAR2) – Country Code of the phone number.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `VALIDATE_DATE` (DATE) – Stores the date when the corresponding value in the phone_number column was validated.
- `VALIDATE_STATUS` (VARCHAR2) – Stores the post validation status of the phone_number column.
- `END_DATE` (DATE) – The date this record becomes invalid for use in the system. User enterable.
- `VALID_YN` (VARCHAR2) – Indicates that the phone number has been validated using the Starwood API and is determined to be valid, a <NULL> value indicates that the phone number has not been validated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_COMM_PREF.PHONE_ID **constraint** OPERA.NAME_PHONE.PHONE_ID (confidence 0.9)
- OPERA.AR$_ACCOUNT.FAX_ID **constraint** OPERA.NAME_PHONE.PHONE_ID (confidence 0.9)
- OPERA.AR$_ACCOUNT.PHONE_ID **constraint** OPERA.NAME_PHONE.PHONE_ID (confidence 0.9)
- OPERA.NAME_PHONE.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.AR$_ACCOUNT.EMAIL_ID **constraint** OPERA.NAME_PHONE.PHONE_ID (confidence 0.9)