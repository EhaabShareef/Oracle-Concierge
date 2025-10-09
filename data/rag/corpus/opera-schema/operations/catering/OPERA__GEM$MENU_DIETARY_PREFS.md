# OPERA.GEM$MENU_DIETARY_PREFS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID to which the Dietary Preferences are linked to.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Type of preference. Derived from PREFERENCE_TYPES table.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – The Preference code. Derived from PREFERENCE_TYPE table.

## Synonyms
- opera (weight 4.789999999999991)