# OPERA.GEM$MENUITEM_DIETARY_PREFS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `MIT_ID` (NUMBER) **NOT NULL** – Menu Item ID to which the Dietary Preferences are linked.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Type of preference. Derived from PREFERENCE_TYPES table.
- `PREFERENCE` (VARCHAR2) **NOT NULL** – The Preference code. Derived from PREFERENCE_TYPE table.

## Synonyms
- opera (weight 4.789999999999991)