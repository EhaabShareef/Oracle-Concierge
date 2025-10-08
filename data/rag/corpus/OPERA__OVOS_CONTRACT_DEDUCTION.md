# OPERA.OVOS_CONTRACT_DEDUCTION

## Columns
- `ID` (NUMBER) **NOT NULL** – Internal ID (Primary Key).
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Internal Contract ID.
- `DEDUCT_CODE` (VARCHAR2) **NOT NULL** – Deduction Code.
- `RULE` (VARCHAR2) – Rule when this deduction is applicable.
- `AMOUNT` (NUMBER) – Flat Amount or Percentage.
- `FORMULA` (VARCHAR2) – Deduction calculation formula.
- `SEQUENCE` (NUMBER) – Order in which the deduction will be calculated.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `OCCUPIED_BY` (VARCHAR2) – Type of guest the deduction is applicable for. ([O]wner, [F]riends/Family, [R]ental).

## Synonyms
- opera (weight 4.789999999999991)