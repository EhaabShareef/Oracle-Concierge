# OPERA.STAGE$_PROFILE_CARDS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Property Name ID profile belongs.
- `CREDIT_CARD_TYPE` (VARCHAR2) **NOT NULL**
- `CREDIT_CARD_NUMBER` (VARCHAR2) **NOT NULL**
- `CREDIT_CARD_NAME` (VARCHAR2)
- `CREDITCARDBEGINDATE` (DATE)
- `CREDIT_CARD_EXPIRATION_STR` (VARCHAR2) – Encrypted credit card expiration date.
- `TMP_CCN` (VARCHAR2) – Temporary Credit Card number.
- `TMP_EDS` (VARCHAR2) – Temporary Expiry Date.
- `CREDIT_CARD_NUMBER_4_DIGITS` (VARCHAR2) – The last 4 digits of the credit card number.
- `VAULT_ID` (VARCHAR2) – Identifies the Credit Card Vault Vendor used for this record.
- `VALID_YN` (VARCHAR2)
- `ERROR_DESC` (VARCHAR2)
- `INACTIVE_DATE` (DATE) – Indicates when the record was inactivated.
- `CREDIT_CARD_EXPIRATION_DATE` (DATE)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.STAGE$_PROFILE_CARDS.RESORT **constraint** OPERA.STAGE_PROFILES.RESORT (confidence 0.9)
- OPERA.STAGE$_PROFILE_CARDS.RESORT_NAME_ID **constraint** OPERA.STAGE_PROFILES.RESORT_NAME_ID (confidence 0.9)