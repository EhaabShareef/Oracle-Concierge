# OPERA.OVOS_ROTATION_RATE_CODES

## Columns
- `ID` (NUMBER) **NOT NULL** – Internal ID for rotation Rate Codes linking with table OVOS_CONTRACT_POINTS.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate code for the rotation configuration.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_ROTATION_RATE_CODES.ID **constraint** OPERA.OVOS_CONTRACT_POINTS.ID (confidence 0.9)