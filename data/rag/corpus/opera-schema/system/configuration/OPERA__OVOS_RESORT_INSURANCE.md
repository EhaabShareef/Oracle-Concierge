# OPERA.OVOS_RESORT_INSURANCE

## Columns
- `INSURANCE_TYPE` (VARCHAR2) **NOT NULL** – Insurance Type code, Primary key.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Insurance Type Description.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date when this record was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `REQUIRED_FOR_RENTAL_YN` (VARCHAR2) – Y=Active Insurance is required to Rent a Unit, N=Active Insurance is not required to Rent a Unit.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_RESORT_INSURANCE.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)