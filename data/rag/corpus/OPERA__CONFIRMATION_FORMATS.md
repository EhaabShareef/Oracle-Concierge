# OPERA.CONFIRMATION_FORMATS

## Columns
- `FORMAT_CODE` (VARCHAR2) **NOT NULL** – Primary key column for the table
- `FORMAT_TYPE` (VARCHAR2) **NOT NULL** – Format type
- `FORMAT_DEFINITION` (VARCHAR2) **NOT NULL** – The format definition which includes the elements of address.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `CAN_DELETE_YN` (VARCHAR2) – Can this Format be deleted
- `DESCRIPTION` (VARCHAR2) – Description of the Confirmation Format
- `ORDER_BY` (NUMBER) – Display Sequence
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CONFIRMATION_FORMATS.FORMAT_TYPE **constraint** OPERA.CONFIRMATION_FORMAT_TYPES.FORMAT_TYPE (confidence 0.9)