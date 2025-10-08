# OPERA.PREFERENCE_TYPES

## Columns
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Type. Primary Key.
- `DESCRIPTION` (VARCHAR2) – Description of the Preference Type.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `MAX_QTY` (NUMBER) – Max Quantity of preferences which can be selected for this preference type.
- `DISPLAY_SEQUENCE` (NUMBER) – The Display sequence of the Preference Type.
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted?
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `ALLOW_SUB_TYPES_YN` (VARCHAR2) – Indicates if Sub Types are allowed.
- `RESERVATION_PREFERENCE_YN` (VARCHAR2) – Indicator whether this preference type can be used in reservations.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PREFERENCE_SUB_TYPES.PREFERENCE_TYPE **constraint** OPERA.PREFERENCE_TYPES.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_SUB_TYPES.CHAIN_CODE **constraint** OPERA.PREFERENCE_TYPES.CHAIN_CODE (confidence 0.9)