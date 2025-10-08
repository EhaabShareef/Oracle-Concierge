# OPERA.ORMS_ALERTS_DAILY_DETAIL

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `TRIGGER_DATE` (DATE) **NOT NULL** – Date when this alert is applicable.
- `ALERT_NAME` (VARCHAR2) **NOT NULL** – User defined alert code.
- `ALERT_KEY` (VARCHAR2) **NOT NULL** – Concatenated key value of the record cause this alert.
- `ALERT_MSG` (VARCHAR2) – Message, user is going to see on the alert screen.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALERTS_DAILY_DETAIL.RESORT **constraint** OPERA.ORMS_ALERTS_DAILY.RESORT (confidence 0.9)
- OPERA.ORMS_ALERTS_DAILY_DETAIL.TRIGGER_DATE **constraint** OPERA.ORMS_ALERTS_DAILY.TRIGGER_DATE (confidence 0.9)
- OPERA.ORMS_ALERTS_DAILY_DETAIL.ALERT_NAME **constraint** OPERA.ORMS_ALERTS_DAILY.ALERT_NAME (confidence 0.9)