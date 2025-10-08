# OPERA.ORMS_BOOKING_CLASS_CODE_DTLS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `CLASS_CODE` (VARCHAR2) **NOT NULL** – Class Code.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `ATTRIBUTE_CODE` (VARCHAR2) **NOT NULL** – Assigned attribute based on defined booking class type.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.RESORT **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.RESORT (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.YIELD_CATEGORY **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.CLASS_CODE **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.CLASS_CODE (confidence 0.9)