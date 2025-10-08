# OPERA.WELCOME_OFFER_ALERT_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `ALERT_DESCRIPTION` (VARCHAR2) – Description of the alert.
- `QUERY_ID` (NUMBER) **NOT NULL** – links to MAIL_QUERY.QUERY_ID.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.WELCOME_OFFER_ALERT_CONFIG.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)