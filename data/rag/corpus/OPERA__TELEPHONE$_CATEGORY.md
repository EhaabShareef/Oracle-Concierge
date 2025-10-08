# OPERA.TELEPHONE$_CATEGORY

## Columns
- `CATEGORY_CODE` (VARCHAR2) **NOT NULL** – Category code for the telephone book
- `DESCRIPTION` (VARCHAR2) – Description of the category
- `ORDER_BY` (NUMBER) – Not used
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `CATEGORY_SEQ` (NUMBER) **NOT NULL** – Display sequence
- `IS_CATEGORY_GENERIC` (VARCHAR2) – Global or Property specific Y/N

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TELEPHONE_BOOK.CATEGORY_SEQ **constraint** OPERA.TELEPHONE$_CATEGORY.CATEGORY_SEQ (confidence 0.9)