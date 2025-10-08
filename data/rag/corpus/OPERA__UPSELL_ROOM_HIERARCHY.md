# OPERA.UPSELL_ROOM_HIERARCHY

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Code identifiying the property
- `FROM_ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Room category requested 
- `TO_ROOM_CATEGORY_LIST` (VARCHAR2) – Room category to which the actual room category can be upsold to.
- `ORDER_BY` (NUMBER)
- `INACTIVE_DATE` (DATE) – Date of inactivation of the entry
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified

## Synonyms
- opera (weight 4.789999999999991)