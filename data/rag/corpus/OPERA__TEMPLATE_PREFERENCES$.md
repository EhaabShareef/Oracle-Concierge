# OPERA.TEMPLATE_PREFERENCES$

## Columns
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Type in which the Preference Belongs.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference Code. Part of the Primary Key.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DESCRIPTION` (VARCHAR2) – Description of the Preference.
- `CRS_PREFERENCE_YN` (VARCHAR2) – Whether this Preference is used in CRS Module or not.
- `ORDER_BY` (NUMBER) – The display sequence  of the Preferences.
- `PREFERENCE_ATTRIBUTE` (VARCHAR2) – Preference Attribute.
- `HOUSEKEEPING_YN` (VARCHAR2) – Indicated if this floor preference is used for task assignments broken out by floor.
- `GLOBAL_YN` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `INACTIVE_DATE` (DATE)
- `OWS_ALLOWED_YN` (VARCHAR2) – Indicates if the preference is exposed in OWS Lookup queries.

## Synonyms
- opera (weight 4.789999999999991)