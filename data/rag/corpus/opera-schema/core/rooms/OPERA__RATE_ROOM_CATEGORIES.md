# OPERA.RATE_ROOM_CATEGORIES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CATEGORY` (VARCHAR2) **NOT NULL** – The room category associated with this combination.
- `DISCOUNT_ALLOWED_YN` (VARCHAR2) **NOT NULL** – Are discounts allowed on this combination? Y/N
- `OVERRIDE_ALLOWED_YN` (VARCHAR2) **NOT NULL** – Are overrides allowed a booking time for this combination? Y/N
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `DESCRIPTION` (VARCHAR2) – A description of this record.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this record applies

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_ROOM_CATEGORIES.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_ROOM_CATEGORIES.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)