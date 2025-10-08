# OPERA.NAME_GUEST_LIST

## Columns
- `LIST_ID` (NUMBER) **NOT NULL** – Internal id to identify the record.
- `NAME_ID` (NUMBER) – Link to name id.
- `LAST_NAME` (VARCHAR2) – Last name of the person.
- `FIRST_NAME` (VARCHAR2) – First name of the person.
- `MIDDLE_NAME` (VARCHAR2) – Middle name of the person.
- `EMAIL` (VARCHAR2) – Email address.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `GUEST_NAME_ID` (NUMBER) – Link to guest name id.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `UPDATE_DATE` (DATE) – The date the record was updated.
- `UPDATE_USER` (NUMBER) – The user that updated the record.
- `INSERT_USER` (NUMBER) – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)