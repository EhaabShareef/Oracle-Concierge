# OPERA.NV_TYPES

## Columns
- `NV_MODULE` (VARCHAR2) **NOT NULL** – Module of this dynamic name-value UI configuration, e.g. RESERVATION, PROFILE, FOLIO, etc.
- `NV_TYPE` (VARCHAR2) **NOT NULL** – Unique code describing the type the dynamic name-value UI configuration (hooks), e.g. BEFORE_SETTLEMENT, RESERVATION_OPTIONS, etc.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.

## Synonyms
- opera (weight 4.789999999999991)