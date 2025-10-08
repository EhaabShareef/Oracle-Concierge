# OPERA.NAME$_CREDIT_CARD

## Columns
- `CREDIT_CARD_ID` (NUMBER) **NOT NULL** – The primary key for this table.
- `NAME_ID` (NUMBER) – The reference to the name that is using this credit card.
- `CREDIT_CARD_TYPE` (VARCHAR2) **NOT NULL** – The type of credit card.
- `CREDIT_CARD_NUMBER` (VARCHAR2) – The number of this credit card.
- `CREDIT_CARD_NAME` (VARCHAR2) – The name as it appears on this credit card.
- `CREDIT_CARD_EXPIRATION_DATE` (DATE) – The date this credit card expires.
- `TRACK2_DATA` (VARCHAR2) – Authorization info.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `CREDIT_LIMIT` (NUMBER) – The limit on this credit card.
- `PRIMARY_YN` (VARCHAR2) – Primary card or not.
- `ISSUE_NUMBER` (VARCHAR2) – Issue number for switch cards.
- `START_DATE` (DATE) – Start date for switch cards.
- `LAPTOP_CHANGE` (NUMBER) – Code to synchronize with Laptop
- `PAYMENT_TYPE` (VARCHAR2) – Payment Method (User Defined Type, links to CREDIT$_CARD.CARD_TYPE )
- `CARD_USAGE` (NUMBER) – Usage of card like debit ot credit.
- `CREDIT_CARD_EXPIRATION_DT_STR` (VARCHAR2) – Encrypted credit card expiration date.
- `CARD_USED_FOR` (VARCHAR2) – Purpose for which this card will be used.  Example Business/Pleasure.
- `TMP_CCN` (VARCHAR2) – Temporary Credit Card number.
- `TMP_EDS` (VARCHAR2) – Temporary Expiry Date.
- `PURGED_YN` (VARCHAR2) – Indicates if this record has been marked as purged.
- `CREDIT_CARD_NUMBER_4_DIGITS` (VARCHAR2) – The last 4 digits of the credit card number.
- `VAULT_ID` (VARCHAR2) – Identifies the Credit Card Vault Vendor used for this record.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CIT_ID` (VARCHAR2) – Customer Initiated Transaction(CIT) Id for Credit Card
- `ORDER_BY` (NUMBER) – The order in which to display this list of credit cards.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `MANUAL_ENTRY_YN` (VARCHAR2) – Indicates if the Card was Manually Entered.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME$_CREDIT_CARD.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.RESERVATION_NAME.CREDIT_CARD_ID **constraint** OPERA.NAME$_CREDIT_CARD.CREDIT_CARD_ID (confidence 0.9)
- OPERA.RESERVATION_RECEIPTS.CREDIT_CARD_ID **constraint** OPERA.NAME$_CREDIT_CARD.CREDIT_CARD_ID (confidence 0.9)
- OPERA.RESERVATION_RECEIPTS_JRNL.CREDIT_CARD_ID **constraint** OPERA.NAME$_CREDIT_CARD.CREDIT_CARD_ID (confidence 0.9)