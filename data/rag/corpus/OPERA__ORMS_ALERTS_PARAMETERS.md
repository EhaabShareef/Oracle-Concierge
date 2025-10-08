# OPERA.ORMS_ALERTS_PARAMETERS

## Columns
- `ALERT_ID` (NUMBER) **NOT NULL** – Reference alert id to definition table.
- `ALERT_NAME` (VARCHAR2) **NOT NULL** – Reference Alert Type to definition table.
- `PARAMETER_NAME` (VARCHAR2) **NOT NULL** – Unique alert parameter name.
- `PARAMETER_VALUE` (VARCHAR2) – User entered parameter value for the alert.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALERTS_PARAMETERS.ALERT_ID **constraint** OPERA.ORMS_ALERTS_DEFINITION.ALERT_ID (confidence 0.9)