# OPERA.NAME$_NOTIFICATIONS

## Columns
- `NAME_ID` (NUMBER) **NOT NULL** – Name ID.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Note Code.
- `NOTE_TITLE` (VARCHAR2) **NOT NULL** – Note Title.
- `NOTE_TEXT` (VARCHAR2) **NOT NULL** – Text that will be displayed.
- `ALL_RESORTS_YN` (VARCHAR2) – Indicates if the notification should be visible in all properties. Default is Y.
- `ALL_DEPARTMENTS_YN` (VARCHAR2) – Indicates if the notification should be visible to all users. Default is Y.
- `INTERNAL_YN` (VARCHAR2) – Indicates if this note should be shown to the guest.
- `CONFIDENTIAL_YN` (VARCHAR2) – Indicates if this note is confidential.
- `RESOLVED_ON` (DATE) – Date this Notification was resolved.
- `RESOLVED_BY` (NUMBER) – User ID who resolved this Notification.
- `UNIVERSAL_NOTIFICATION_ID` (NUMBER) – Unique ID.
- `SHARED_YN` (VARCHAR2) – Indicates if this notification is shared by multiple properties.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated the record.
- `INACTIVE_DATE` (DATE) – Inactive date of the record indicating that this record is no longer in use and can be purged by the purge routine.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `NOTIFICATION_ID` (NUMBER) **NOT NULL** – Unique ID for each Notification.
- `NOTIFICATION_AREAS` (VARCHAR2) **NOT NULL** – Comma separated list of areas where this notification will be shown. Possible values are 'PROFILE', 'CHECK IN', 'RESERVATION', 'CHECK OUT', 'NEVER'.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$_NOTIFICATION_RESORTS.NOTIFICATION_ID **constraint** OPERA.NAME$_NOTIFICATIONS.NOTIFICATION_ID (confidence 0.9)
- OPERA.NAME$_NOTIFICATIONS.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)