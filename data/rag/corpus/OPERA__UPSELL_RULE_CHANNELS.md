# OPERA.UPSELL_RULE_CHANNELS

## Columns
- `UPSELL_RULE_ID` (NUMBER) **NOT NULL** – Internal upsell rule id
- `CHANNEL` (VARCHAR2) **NOT NULL** – Referenced membership type
- `INSERT_USER` (NUMBER) – The user who created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user who modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)