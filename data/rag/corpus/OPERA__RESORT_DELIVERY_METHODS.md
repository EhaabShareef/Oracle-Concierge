# OPERA.RESORT_DELIVERY_METHODS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DELIVERY_TYPE` (VARCHAR2) **NOT NULL** – Deliver Type, possible values: AR, BILLING, CONFIRMATION, LEADS, OWS, OVOS.
- `REPORT_NAME` (VARCHAR2) – Specifies the report name for Lead Email delivery.
- `EMAIL_FROM` (VARCHAR2) – The Email Sender ID.
- `EMAIL_YN` (VARCHAR2) – Specifies if an EMAIL should be delivered.
- `EMAIL_FORMAT` (VARCHAR2) – EMAIL Format: HTML, RTF, PDF
- `EMAIL_ATTACH_YN` (VARCHAR2) – EMAIL is send embedded or attached.
- `EMAIL_BODY` (VARCHAR2) – EMAIL Body Template Text.
- `EMAIL_FAX_YN` (VARCHAR2)
- `EMAIL_FAX_FORMAT` (VARCHAR2)
- `EMAIL_FAX_PREFIX` (VARCHAR2)
- `EMAIL_FAX_SUFFIX` (VARCHAR2)
- `EMAIL_FAX_DOMAIN` (VARCHAR2) – FAX Server Domain, i.e ZETAFAX or VMZETAFAX
- `EMAIL_FAX_ATTACH_YN` (VARCHAR2)
- `EMAIL_FAX_BODY` (VARCHAR2)
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `EMAIL_USER_PASSWORD` (VARCHAR2) – SMPT Server User Password.
- `EMAIL_FAX_USER_ID` (VARCHAR2) – EMAIL/FAX User ID.
- `EMAIL_FAX_USER_PASSWORD` (VARCHAR2) – EMAIL/FAX User Password.
- `EMAIL_FAX_BODY_YN` (VARCHAR2) – Sends the body text if Y.
- `EMAIL_FAX_SUBJECT_YN` (VARCHAR2) – sends the Subject line if Y.
- `EMAIL_SUBJECT` (VARCHAR2) – Subject line for the email.
- `FAX_SUBJECT` (VARCHAR2) – Subject line for the fax.
- `INBOUND_EMAIL_SERVER` (VARCHAR2) – Email Server Name for incoming emails.
- `EMAIL_ATTACH_ICAL_YN` (VARCHAR2) – Attach iCalendar Event if Y
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `EMAIL_FAX_FROM` (VARCHAR2) – Outgoing Fax From Line.
- `EMAIL_USER_ID` (VARCHAR2) – SMPT Server User ID.
- `EMAIL_SERVER_NAME` (VARCHAR2) – SMTP Email Server Name.
- `EMAIL_FAX_SERVER_NAME` (VARCHAR2) – Email or Fax Server Name.

## Synonyms
- opera (weight 4.789999999999991)