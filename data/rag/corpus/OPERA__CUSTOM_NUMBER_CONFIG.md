# OPERA.CUSTOM_NUMBER_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property the record belongs to.
- `CUSTOM_CODE` (VARCHAR2) **NOT NULL** – Internal code to identify the custom number.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the custom number.
- `AREA` (VARCHAR2) **NOT NULL** – The area where this custom number will be used. Values can be Folio,PaymentReceipt.
- `FORMULA` (VARCHAR2) **NOT NULL** – The formula to generate the custom number.
- `CONDITION` (VARCHAR2) – The condition to be met to generate and apply the custom number.
- `BEGIN_DATE` (DATE) – The custom number configuration start date.
- `END_DATE` (DATE) – The custom number configuration end date.
- `ORDER_BY` (NUMBER) – The sequence of the custom number.
- `INACTIVE_DATE` (DATE) – The date on which the configuration is inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – ID of the user who inserted this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted.
- `UPDATE_USER` (NUMBER) **NOT NULL** – ID of the user who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code for the chain to which the property belongs.

## Synonyms
- opera (weight 4.789999999999991)