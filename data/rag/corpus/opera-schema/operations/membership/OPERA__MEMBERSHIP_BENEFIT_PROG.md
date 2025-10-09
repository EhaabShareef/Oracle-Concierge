# OPERA.MEMBERSHIP_BENEFIT_PROG

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `MEMBERSHIP_TYPE` (VARCHAR2) **NOT NULL** – Link to membership type.
- `BENEFIT_CODE` (VARCHAR2) **NOT NULL** – Benefit code.
- `DESCRIPTION` (VARCHAR2) – Description of the program.
- `INSERT_USER` (NUMBER) **NOT NULL** – User id who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date of creation.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User id who last updated the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Last date of update.
- `END_DATE` (DATE) – End date of the program.
- `INACTIVE_DATE` (DATE) – Inactive date.
- `BEGIN_DATE` (DATE) – Begin date of the program.
- `MIN_MEMBERSHIP_LEVEL` (VARCHAR2) – Min value for membership level. This is the minumum membership level member gets for enrolling into this program.

## Synonyms
- opera (weight 4.789999999999991)