# OPERA.CONFIRMATION_FORMAT_TYPES

## Columns
- `FORMAT_TYPE` (VARCHAR2) **NOT NULL** – Primary key for the table.
- `DESCRIPTION` (VARCHAR2) – Description of the format type.
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `CAN_DELETE_YN` (VARCHAR2) – Can this Format be deleted

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CONFIRMATION_FORMATS.FORMAT_TYPE **constraint** OPERA.CONFIRMATION_FORMAT_TYPES.FORMAT_TYPE (confidence 0.9)
- OPERA.CONFIRM_FORMAT_ELEMENTS.FORMAT_TYPE **constraint** OPERA.CONFIRMATION_FORMAT_TYPES.FORMAT_TYPE (confidence 0.9)