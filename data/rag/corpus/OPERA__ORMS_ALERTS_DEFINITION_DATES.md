# OPERA.ORMS_ALERTS_DEFINITION_DATES

## Columns
- `ALERT_ID` (NUMBER) **NOT NULL** – Alert ID (PK).
- `ALERT_DATE` (DATE) **NOT NULL** – Alert Date (PK).
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `DATE_FLAG` (VARCHAR2) – Determines if this date is to be [I]ncluded or [E]xcluded from the dates of the season/events configured for the alert.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALERTS_DEFINITION_DATES.ALERT_ID **constraint** OPERA.ORMS_ALERTS_DEFINITION.ALERT_ID (confidence 0.9)