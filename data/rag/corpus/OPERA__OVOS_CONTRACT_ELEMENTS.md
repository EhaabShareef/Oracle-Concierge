# OPERA.OVOS_CONTRACT_ELEMENTS

## Columns
- `ID` (NUMBER) **NOT NULL** – Internal ID. Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Internal Contract ID.
- `ELEMENT_CODE` (VARCHAR2) **NOT NULL** – Element Code.
- `ELEMENT_MULTIPLIER` (NUMBER) **NOT NULL** – Multiplier for Element point value.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_ELEMENTS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_ELEMENTS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)
- OPERA.OVOS_CONTRACT_ELEMENTS.RESORT **constraint** OPERA.OVOS_ELEMENTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_ELEMENTS.ELEMENT_CODE **constraint** OPERA.OVOS_ELEMENTS.ELEMENT_CODE (confidence 0.9)