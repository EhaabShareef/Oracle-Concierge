# OPERA.LEAD$NOTIFICATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code this record belongs to.
- `NOTIFICATION_GROUP` (VARCHAR2) **NOT NULL** – Notification Group.
- `NOTIFICATION_CODE` (VARCHAR2) **NOT NULL** – Notification Code.
- `LEAD_ID` (NUMBER) **NOT NULL** – Referenced Lead ID.
- `DATA_YN` (VARCHAR2) – Indicates if a Data Notification was generated.
- `EMAIL_YN` (VARCHAR2) – Indicates if an Email Notification was generated.
- `NOTIFICATION_DATE` (DATE) – The date the notification was created for the lead.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)