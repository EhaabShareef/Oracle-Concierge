# OPERA.GUEST_CHECK_DETAILS

## Columns
- `CHECK_NUMBER` (VARCHAR2) **NOT NULL** – Check Number
- `CHECK_DETAIL` (CLOB) – Contains clear text check details or the check image
- `CHECK_DATE` (DATE) **NOT NULL** – Date when the check was issued.
- `CHECK_OUTLET` (VARCHAR2) – The outlet where the Check was consumed
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2)
- `CHECK_IMAGE_YN` (VARCHAR2) – Indicates if the column CHECK_DETAIL contains the image of the check

## Synonyms
- opera (weight 4.789999999999991)