# OPERA.OVOS_INSURANCE_TEMPLATE

## Columns
- `INSURANCE_TYPE` (VARCHAR2) **NOT NULL** – Insurance Type code, Primary key.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Insurance Type Description.
- `ORDER_BY` (NUMBER) – Display Squence.
- `INACTIVE_DATE` (DATE) – Date when record was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `REQUIRED_FOR_RENTAL_YN` (VARCHAR2) – Y=Active Insurance is required to Rent a Unit, N=Active Insurance is not required to Rent a Unit.

## Synonyms
- opera (weight 4.789999999999991)