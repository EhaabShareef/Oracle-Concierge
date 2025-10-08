# OPERA.CONTROL_SEQ_INFO

## Columns
- `SEQ_VALUE` (NUMBER) – Current sequence value.
- `KEY_VALUE` (VARCHAR2) **NOT NULL** – Key Value of the receipt type.
- `ROOM_CLASS` (VARCHAR2) – Room Class
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `FOLIO_TYPE` (VARCHAR2) – Folio Type
- `PAYMENT_TYPE` (VARCHAR2) – Payment tax type. DP=Deposit Payment,FP=Front Office Payment,CN=Credit Note,CL=City Ledger,AR=AR Payment,NV=NonVAT
- `PREFIX_SEQ_NO` (VARCHAR2) – Starting characters in the Starting Bill No for Turkey Requirements.
- `MIN_VALUE` (NUMBER) – Minimum value for the sequnce.
- `MAX_VALUE` (NUMBER) – Maximum value for the sequence, next value will be min_value.
- `SEQ_DATE` (DATE) – Date associated with this sequence.
- `RESET_AT_NEW_DATE_YN` (VARCHAR2) – Set sequence to min_value when new date is different than seq_date.
- `INACTIVE_YN` (VARCHAR2) – Indicates if this record is inactive.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `INCREMENT_VALUE` (NUMBER) – Value to be incremented by.
- `COUNTRY_CODE` (VARCHAR2) – Country code is stored in order to handle sequences that belong to a country requirement.  In case of Philippines, these are to be shown on a screen.

## Synonyms
- opera (weight 4.789999999999991)