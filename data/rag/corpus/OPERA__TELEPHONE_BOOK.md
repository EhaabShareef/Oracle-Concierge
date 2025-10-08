# OPERA.TELEPHONE_BOOK

## Columns
- `CATEGORY_CODE` (VARCHAR2) **NOT NULL** – Category the entry belongs to
- `NAME` (VARCHAR2) **NOT NULL** – Name of the entry
- `TELEPHONE` (VARCHAR2) – Telephone number
- `REMARKS` (VARCHAR2) – Remarks for the entry
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CATEGORY_SEQ` (NUMBER) **NOT NULL** – Display sequence
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `WEB_ADDRESS` (VARCHAR2) – This field stores the Internet URL.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TELEPHONE_BOOK.CATEGORY_SEQ **constraint** OPERA.TELEPHONE$_CATEGORY.CATEGORY_SEQ (confidence 0.9)