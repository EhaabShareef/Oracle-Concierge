# OPERA.ORMS_ALERTS_DAILY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ALERT_NAME` (VARCHAR2) **NOT NULL** – User defined Alert Code.
- `TRIGGER_DATE` (DATE) **NOT NULL** – Date when this alert is applicable.
- `STATUS` (VARCHAR2) **NOT NULL** – Current status(Viewed or New) of this Alert.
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