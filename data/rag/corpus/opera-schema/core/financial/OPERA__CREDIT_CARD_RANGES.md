# OPERA.CREDIT_CARD_RANGES

## Columns
- `CC_CARD` (VARCHAR2) **NOT NULL** – 2 Letter Card type like AX for Amex.
- `CARDNO_FROM` (VARCHAR2) **NOT NULL** – Start range of credit card no
- `CARDNO_TO` (VARCHAR2) **NOT NULL** – End range of credit card no
- `AUTH_REVERSAL_YN` (VARCHAR2) – Authorisation reserval allowed for this card type
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – User that created this record
- `CARD_NUMBER_LENGTH` (VARCHAR2) – Valid lengths of card number for this card type. Will be NULL for non-SID records.
- `CARD_PREFIX` (VARCHAR2) – Valid card number prefix for this card type. Will be NULL for non-SID records.
- `VALIDATION_RULE` (VARCHAR2) – MOD-10,  User-Defined etc. Will be NULL for non-SID records.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that last updated this record
- `PAYMENT_METHOD` (VARCHAR2) – Payment Method, will be NULL for SID records
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was last updated
- `RESORT` (VARCHAR2) – Property this record belongs to, NULL for SID records

## Synonyms
- opera (weight 4.789999999999991)