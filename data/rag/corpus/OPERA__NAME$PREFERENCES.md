# OPERA.NAME$PREFERENCES

## Columns
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Type.
- `PREFERENCE_VALUE` (VARCHAR2) **NOT NULL** – Preference Code.
- `NAME_ID` (NUMBER) **NOT NULL** – Reference to the name that owns this record.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `CHARGE_YN` (VARCHAR2) – Not used.
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `EXTERNAL_PREFERENCE_ID` (VARCHAR2) – Unique ID in External System.
- `MPCODE` (VARCHAR2) – Not Used.
- `DESCRIPTION` (VARCHAR2) – Description of the Preference code for the display purpose in the profile form.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$PREFERENCES.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)