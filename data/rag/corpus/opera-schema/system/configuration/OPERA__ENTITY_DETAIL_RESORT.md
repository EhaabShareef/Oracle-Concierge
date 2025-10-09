# OPERA.ENTITY_DETAIL_RESORT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ENTITY_NAME` (VARCHAR2) **NOT NULL** – The entity that owns this value.
- `ATTRIBUTE_CODE` (VARCHAR2) **NOT NULL** – The attribute value for this row.
- `DESCRIPTION` (VARCHAR2) – The description of this value.
- `LANGUAGE_CODE` (VARCHAR2) – Language code of the entity if applicable.
- `COMMENTS` (VARCHAR2) – Additional Comment.
- `DISPLAY_COLOR` (VARCHAR2) – Color to display this code.
- `ORDER_BY` (NUMBER) – The order to display a list of these values.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CAN_DELETE_YN` (VARCHAR2) – Set to N if this attribute code is required by the system and should not be deleted, else set to Y

## Synonyms
- opera (weight 4.789999999999991)