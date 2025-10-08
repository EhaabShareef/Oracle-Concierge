# OPERA.NAME$_NOTIFICATION_RESORTS

## Columns
- `NOTIFICATION_ID` (NUMBER) **NOT NULL** – Unique ID for each Notification.
- `RESORT` (VARCHAR2) **NOT NULL** – Property where this notification should be visible.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who updated the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$_NOTIFICATION_RESORTS.NOTIFICATION_ID **constraint** OPERA.NAME$_NOTIFICATIONS.NOTIFICATION_ID (confidence 0.9)