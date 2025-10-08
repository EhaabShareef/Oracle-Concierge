# OPERA.FOREIGN_CURRENCY_LIMITS

## Columns
- `CURRENCY_CODE` (VARCHAR2) **NOT NULL** – Currency Code.
- `LOCAL_YN` (VARCHAR2) **NOT NULL** – Identifies if this foreign currency exchange limit is for a local or foreign guest.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `DAILY_LIMIT` (NUMBER) – Daily foreign currency exchange limit for this currency.
- `MONTHLY_LIMIT` (NUMBER) – Monthly foreign currency exchange limit for this currency.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `TRANSACTION_LIMIT` (NUMBER) – Transaction Limit of foreign currency exchange for this currency.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FOREIGN_CURRENCY_LIMITS.CURRENCY_CODE **constraint** OPERA.FOREIGN_CURRENCY.CURRENCY_CODE (confidence 0.9)
- OPERA.FOREIGN_CURRENCY_LIMITS.CHAIN_CODE **constraint** OPERA.FOREIGN_CURRENCY.CHAIN_CODE (confidence 0.9)