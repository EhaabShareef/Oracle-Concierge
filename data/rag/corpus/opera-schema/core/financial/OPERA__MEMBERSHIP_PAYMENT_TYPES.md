# OPERA.MEMBERSHIP_PAYMENT_TYPES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Membership type.
- `PAYMENT_TYPE` (VARCHAR2) **NOT NULL** – Payment type.
- `CALC_POINTS` (VARCHAR2) – Indicates if points are to be calculated. [A]lways, [P]rompt to check and NULL=No points
- `INSERT_DATE` (DATE) – Date this record was created.
- `INSERT_USER` (NUMBER) – User who created this record.
- `UPDATE_DATE` (DATE) – Date this record was last updated.
- `UPDATE_USER` (NUMBER) – User who last updated this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_PAYMENT_TYPES.RESORT **constraint** OPERA.CREDIT$_CARD.RESORT (confidence 0.9)
- OPERA.MEMBERSHIP_PAYMENT_TYPES.PAYMENT_TYPE **constraint** OPERA.CREDIT$_CARD.CARD_TYPE (confidence 0.9)