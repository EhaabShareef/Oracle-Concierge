# OPERA.GUEST_LOOKUP_PREF

## Columns
- `LOOKUP_SEQ_ID` (NUMBER) **NOT NULL** – Internal id
- `PREFERENCE` (VARCHAR2) **NOT NULL** – Preference code
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference type
- `DESCRIPTION` (VARCHAR2) – Preference description
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GUEST_LOOKUP_PREF.LOOKUP_SEQ_ID **constraint** OPERA.GUEST$_LOOKUP.LOOKUP_SEQ_ID (confidence 0.9)