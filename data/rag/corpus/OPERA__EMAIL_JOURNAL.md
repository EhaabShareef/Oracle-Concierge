# OPERA.EMAIL_JOURNAL

## Columns
- `EMAIL_SEQNO` (NUMBER) **NOT NULL** – Primary Key from Sequence Number.
- `ORIGIN` (VARCHAR2) **NOT NULL** – Email Origin, sent for ACCOUNT,CONTACT, ACTIVITY.
- `ORIGIN_ID` (NUMBER) **NOT NULL** – Origin ID like Account ID, Contact ID, Activity ID.
- `SENDER_EMAIL` (VARCHAR2) – Email Address of person sending the e-mail.
- `SENDER_ID` (NUMBER) – Name ID of person sending the email.
- `TO_RECIPIENTS` (VARCHAR2) – List of TO recipients separated by �;�.
- `CC_RECIPIENTS` (VARCHAR2) – List of CC recipients separated by �;�.
- `EMAIL_SUBJECT` (VARCHAR2) – Email Subject Line.
- `EMAIL_BODY` (CLOB) – Contents of the email
- `SEND_DATE` (DATE) – Timestamp this email was send.
- `ATTACHMENTS` (VARCHAR2) – List of files attached separated by �;�.
- `RESEND_FOR_ID` (NUMBER) – If Email was resend, this contains the original email ID.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `BCC_RECIPIENTS` (VARCHAR2) – List of BCC recipients separated by �;�.
- `PLAIN_TEXT_YN` (VARCHAR2) – If set to �Y� email will be sent in plain text format.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EMAIL_ATTACHMENT.EMAIL_ID **constraint** OPERA.EMAIL_JOURNAL.EMAIL_SEQNO (confidence 0.9)