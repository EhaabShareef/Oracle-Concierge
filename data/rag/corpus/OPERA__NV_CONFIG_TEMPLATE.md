# OPERA.NV_CONFIG_TEMPLATE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code record belongs to, chain code 'CHA' indicates a global record.
- `NV_MODULE` (VARCHAR2) **NOT NULL** – Module of this dynamic name-value UI configuration, e.g. RESERVATION, PROFILE, FOLIO, etc.
- `NV_TYPE` (VARCHAR2) **NOT NULL** – Code describing the type the dynamic name-value UI configuration, e.g. BEFORE_SETTLEMENT, RESERVATION_OPTION, etc.
- `NV_CONFIG_NAME` (VARCHAR2) **NOT NULL** – Unique name of the dynamic name-value UI configuration record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SID_YN` (VARCHAR2) – Indicates if this record was created as seeded data and is therefore considered to be global.
- `HAS_UI_YN` (VARCHAR2) – Indicates if this NV configuration includes a UI component.
- `TEMPLATE_VERSION` (VARCHAR2) – Version of the NV_CONFIG_TEMPLATE.
- `NV_METADATA` (CLOB) – JSON containing the metadata for this NV UI template.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `NV_CONFIG_DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the dynamic name-value UI configuration record.
- `PURGE_DAY_THRESHOLD` (NUMBER) – Number of days after which a record of this type can be purged, based on INSERT_DATE. A NULL value indicates that records will not be purged.

## Synonyms
- opera (weight 4.789999999999991)