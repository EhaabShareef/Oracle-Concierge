# OPERA.RESORT$NOTIFICATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code this record belongs to.
- `BOOKING_STATUS` (VARCHAR2) – Booking Status that triggers the Notification (i.e. Lead turns into an OPT Booking)
- `DATA_YN` (VARCHAR2) – Indicates if data notification records can be configured.
- `ALERT_ON_CREATION_YN` (VARCHAR2) – Indicates if a notification will be generated upon activity creation.
- `ACTIVITY_TYPE` (VARCHAR2) – Internal Notification Activity Type that uniquely identifies each notification record.
- `NOTIFICATION_TEXT` (VARCHAR2) – Notification Text.
- `NOTIFY_LEAD_OWNER` (VARCHAR2) – Data Notification: Indicates which combination of lead owners will be alerted: [O]verall Owner, [R]ooms Owner, [C]atering Owner
- `DATA_RECIPIENTS` (VARCHAR2) – List of the salesrep codes to which the Data Notification is sent.
- `EMAIL_YN` (VARCHAR2) – Indicates if an email notification records can be configured.
- `EMAIL_SUBJECT` (VARCHAR2) – Email Subject line.
- `EMAIL_BODY` (VARCHAR2) – Email Body content.
- `NOTIFY_LEAD_OWNER_EMAIL` (VARCHAR2) – Data/Email Notification: Indicates which combination of lead owners will be alerted: [O]verall Owner, [R]ooms Owner, [C]atering Owner
- `NOTIFY_CENTRAL_OWNER_YN` (VARCHAR2) – Indicates if the SFA lead owner will be alerted.
- `EMAIL_RECIPIENTS` (VARCHAR2) – List of email addresses to which the Email Notification is sent.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date this record was marked inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NOTIFICATION_CODE` (VARCHAR2) **NOT NULL** – Notification Code.
- `DESCRIPTION` (VARCHAR2) – Description.
- `TIME_COMPONENT_YN` (VARCHAR2) – Indicates if the Notification has a time component, i.e. Lead not opened after x hours.
- `NOTIFICATION_GROUP` (VARCHAR2) **NOT NULL** – Notification Group.
- `HOURS_BEFORE_ALERT` (NUMBER) – Number of hours to trigger the Notification (i.e. Leads not opened for 3 hours)

## Synonyms
- opera (weight 4.789999999999991)