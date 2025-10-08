# OPERA.WPER

> Hotel Mobile Persistence Storage.

## Columns
- `WPER_ID` (NUMBER) **NOT NULL** – Primary Key populated by a sequence.
- `WPER_USER_IDENTIFIER` (VARCHAR2) **NOT NULL** – Only the WPER_USER_IDENTIFIER required a more explanatory text.
- `WPER_DATA` (CLOB) – Actual record which contains the data.
- `WPER_TIMESTAMP` (DATE) – Date and Time this record was inserted.
- `WPER_EXPIRED` (DATE) – Date when this record will expire.

## Synonyms
- opera (weight 4.789999999999991)