# OPERA.PREFERENCE_SUB_TYPES

## Columns
- `PREFERENCE_SUB_TYPE` (VARCHAR2) **NOT NULL** – Preference Sub Type.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `PREFERENCE_TYPE` (VARCHAR2) **NOT NULL** – Preference Type.
- `DESCRIPTION` (VARCHAR2) – Description.
- `MAX_QTY` (NUMBER) – Maximum quantity of preferences, which can be selected for this preference type.
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted?
- `ORDER_BY` (NUMBER) – The display sequence of the Preference Sub Type.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PREFERENCE_SUB_TYPES.PREFERENCE_TYPE **constraint** OPERA.PREFERENCE_TYPES.PREFERENCE_TYPE (confidence 0.9)
- OPERA.PREFERENCE_SUB_TYPES.CHAIN_CODE **constraint** OPERA.PREFERENCE_TYPES.CHAIN_CODE (confidence 0.9)