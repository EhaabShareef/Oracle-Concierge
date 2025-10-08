# OPERA.CONFIRM_FORMAT_ELEMENTS

## Columns
- `FORMAT_TYPE` (VARCHAR2) **NOT NULL** – Stores the confirmation format type
- `FORMAT_ELEMENT` (VARCHAR2) **NOT NULL** – Stores the format element
- `ORDER_BY` (NUMBER) – The order of format elements
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `CAN_DELETE_YN` (VARCHAR2) – Can this Format be deleted
- `EXTENDED_YN` (VARCHAR2) – Y=Element contains extended characters
- `DESCRIPTION` (VARCHAR2) – Element description

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CONFIRM_FORMAT_ELEMENTS.FORMAT_TYPE **constraint** OPERA.CONFIRMATION_FORMAT_TYPES.FORMAT_TYPE (confidence 0.9)