# OPERA.ORMS_BOOKING_CLASS_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `YIELD_CATEGORY` (VARCHAR2) **NOT NULL** – Yield Category.
- `CLASS_CODE` (VARCHAR2) **NOT NULL** – User defined class code.
- `CLASS_DESCRIPTION` (VARCHAR2) **NOT NULL** – User defined description for class code.
- `CLASS_TYPE` (VARCHAR2) **NOT NULL** – Class Type. Possible values are T (Transient) and B (Block).
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.RESORT **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.RESORT (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.YIELD_CATEGORY **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.YIELD_CATEGORY (confidence 0.9)
- OPERA.ORMS_BOOKING_CLASS_CODE_DTLS.CLASS_CODE **constraint** OPERA.ORMS_BOOKING_CLASS_CODES.CLASS_CODE (confidence 0.9)