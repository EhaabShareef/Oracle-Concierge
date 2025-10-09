# OPERA.OVOS_RESORT_DOC

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DOC_TYPE` (VARCHAR2) **NOT NULL** – Document Type.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Document Description.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INACTIVE_DATE` (DATE) – Date when this record was inactivated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_RESORT_DOC.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)