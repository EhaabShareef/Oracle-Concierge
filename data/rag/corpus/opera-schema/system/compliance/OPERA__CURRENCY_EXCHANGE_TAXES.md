# OPERA.CURRENCY_EXCHANGE_TAXES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `SERVICE_TAX_TYPE` (VARCHAR2) **NOT NULL** – Stores the Service tax type. Possible values can be: R1, R2, R3 and so on.
- `MIN_AMOUNT` (NUMBER) – Minimum amount applicable to apply tax on the Currency Exchange.
- `MAX_AMOUNT` (NUMBER) – Maximum amount applicable to apply tax on the Currency Exchange.
- `MAX_SERVICE_TAX` (NUMBER) – Flat amount service tax to be used when calculated service tax amount exceeds the flat amount.
- `PERCENT_TAX` (NUMBER) – Tax Percentage applicable based on the service tax type.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `MIN_SERVICE_TAX` (NUMBER) – Flat amount service tax to be used when calculated service tax amount is less than this flat amount.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `NOTIONAL_AMOUNT` (NUMBER) – Notional amount applicable based on the service tax type range.

## Synonyms
- opera (weight 4.789999999999991)