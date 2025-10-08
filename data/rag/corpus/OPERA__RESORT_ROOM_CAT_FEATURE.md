# OPERA.RESORT_ROOM_CAT_FEATURE

## Columns
- `FEATURE_TYPE` (VARCHAR2) – Not used
- `DESCRIPTION` (VARCHAR2) – The description of this feature for this particular room category.  Used as part of the long descrip
- `ORDER_BY` (NUMBER) – The order that the compilation routine adds these features to the short & long descriptions.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FEATURE` (VARCHAR2) **NOT NULL** – The feature that helps to describe this room category
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category which this feature helps to describe

## Synonyms
- opera (weight 4.789999999999991)