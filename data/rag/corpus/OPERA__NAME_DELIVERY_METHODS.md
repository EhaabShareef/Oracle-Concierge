# OPERA.NAME_DELIVERY_METHODS

## Columns
- `DELIVERY_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `NAME_ID` (NUMBER) **NOT NULL** – The reference to the profile ID that owns this delivery method.
- `DELIVERY_TYPE` (VARCHAR2) **NOT NULL** – The delivery type.
- `DELIVERY_VALUE` (VARCHAR2) – The delivery type value.
- `PRIMARY_YN` (VARCHAR2) – Indicates the primary delivery type.
- `DISPLAY_SEQ` (NUMBER) – Order in which delivery types should be displayed.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `MODULE` (VARCHAR2) **NOT NULL** – Module where this delivery method will be used, e.g. EFOLIO_EXPORT, EINVOICE, FISCAL, etc.

## Synonyms
- opera (weight 4.789999999999991)