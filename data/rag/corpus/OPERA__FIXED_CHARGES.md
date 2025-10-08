# OPERA.FIXED_CHARGES

## Columns
- `FIXED_CHARGES_ID` (NUMBER) **NOT NULL** – Unique number to identify the entry.
- `TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) – Reservation Name ID.
- `QUANTITY` (NUMBER) **NOT NULL** – Quantity.
- `PRICE` (NUMBER) – Price of the product.
- `FREQUENCY` (CHAR) **NOT NULL** – Frequency.
- `BEGIN_DATE` (DATE) **NOT NULL** – The date from which the charge is effective.
- `END_DATE` (DATE) **NOT NULL** – The date from which the charge is not effective.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ARTICLE_ID` (NUMBER) – Internal Article ID from article$_codes table
- `DAY_TO_EXECUTE` (VARCHAR2) – Frequency of when to execute.
- `YEARLY_FIXED_CHARGES` (DATE) – Date to run yearly fixed charges.
- `ROOM_NTS` (NUMBER) – Number of comp or cash room nights to allocate for this posting.
- `ACCOUNT_CODE` (NUMBER) – AR account code.
- `BEGIN_DATE_NULLABLE` (DATE) – The date from which the charge is effective (null allowed).
- `END_DATE_NULLABLE` (DATE) – The date from which the charge is not effective (null allowed).
- `PERCENTAGE` (NUMBER) – Stores the percentage of the share amount to apply as a fixed charge to the guest.
- `SUPPLEMENT` (VARCHAR2) – Stores supplemental information regarding the fixed charge to be posted.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FIXED_CHARGES.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.FIXED_CHARGES.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)