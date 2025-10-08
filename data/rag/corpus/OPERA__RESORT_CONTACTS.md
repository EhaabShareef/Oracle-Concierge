# OPERA.RESORT_CONTACTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `NAME_ID` (NUMBER) **NOT NULL** – Contact/Employee Link ID.
- `PRIMARY_YN` (VARCHAR2) – Indicated Primary Contact.
- `COMM_ADDRESS` (VARCHAR2) – Communication Address like e-mail address or Fax number.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CONTACT_TYPE` (VARCHAR2) – Defines the contact role in this property, possible values: [G]eneral, [L]ead, [C]ontract
- `COMM_METHOD` (VARCHAR2) **NOT NULL** – Communication Method: DATA, EMAIL, FAX, PRINTER.

## Synonyms
- opera (weight 4.789999999999991)