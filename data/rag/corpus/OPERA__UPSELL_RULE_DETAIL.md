# OPERA.UPSELL_RULE_DETAIL

## Columns
- `UPSELL_RULE_ID` (NUMBER) **NOT NULL** – Internal rule id
- `LEVEL_ID` (NUMBER) **NOT NULL** – Internal tier id
- `UPSELL_AMOUNT` (NUMBER) – Upsell amount
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)