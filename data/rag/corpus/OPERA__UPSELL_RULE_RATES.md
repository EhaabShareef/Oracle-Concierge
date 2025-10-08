# OPERA.UPSELL_RULE_RATES

## Columns
- `RATE_SOURCE` (VARCHAR2) **NOT NULL** – Referenced rate code or rate category
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `UPSELL_RULE_ID` (NUMBER) **NOT NULL** – Internal upsell rule id
- `UPDATE_USER` (NUMBER) – The user that modified the record

## Synonyms
- opera (weight 4.789999999999991)