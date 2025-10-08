# OPERA.EXT_SC_MAPPING

## Columns
- `EXT_SC_STATUS_CODE` (VARCHAR2) **NOT NULL** – Booking Control.  "F" controlled by Opera. "D" controled by external system.
- `BOOK_CONTROL_CODE` (VARCHAR2) – External SC Status Code. Valid values are "T" Tentative, "D" Definite, "C" Cancellation.
- `OPERA_STATUS_CODE` (VARCHAR2) – Opera Booking Status Code.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `EXT_ORIG_STATUS_CODE` (VARCHAR2) – Original external status of the booking. "D" (Definite) ,"T" (Tentative) or NULL. Required to determine the booking status of a definite booking moving over to Opera control.

## Synonyms
- opera (weight 4.789999999999991)