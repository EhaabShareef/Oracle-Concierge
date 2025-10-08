# OPERA.EXP_CREDIT_CARD_DETAILS

## Columns
- `EXP_DATA_ID` (NUMBER) **NOT NULL** – Internal export data ID.
- `EXP_DATA_DTL_ID` (NUMBER) **NOT NULL** – Internal export data detail ID.
- `EXP_SEQ_NO` (NUMBER) **NOT NULL** – Sequence number of occurence of the credit card details in the exported data string.
- `CREDIT_CARD_NUMBER` (VARCHAR2) – Credit card information in the exported data.
- `CREDIT_CARD_ID` (NUMBER) – Credit Card ID.
- `CREDIT_CARD_NUMBER_LENGTH` (NUMBER) – Length of the credit card information in the exported data.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_CREDIT_CARD_DETAILS.EXP_DATA_ID **constraint** OPERA.EXP_DATA_DTL.EXP_DATA_ID (confidence 0.9)
- OPERA.EXP_CREDIT_CARD_DETAILS.EXP_DATA_DTL_ID **constraint** OPERA.EXP_DATA_DTL.EXP_DATA_DTL_ID (confidence 0.9)