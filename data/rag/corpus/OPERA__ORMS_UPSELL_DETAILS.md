# OPERA.ORMS_UPSELL_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `HEADER_ID` (NUMBER) **NOT NULL** – Internal ID.
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – Internal Room Category.
- `UPSELL_AMT` (NUMBER) **NOT NULL** – Upsell Amount.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date on which record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date on which record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_UPSELL_DETAILS.RESORT **constraint** OPERA.ORMS_UPSELL_HEADER.RESORT (confidence 0.9)
- OPERA.ORMS_UPSELL_DETAILS.HEADER_ID **constraint** OPERA.ORMS_UPSELL_HEADER.HEADER_ID (confidence 0.9)