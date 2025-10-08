# OPERA.OVOS_ELEMENTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `ELEMENT_CODE` (VARCHAR2) **NOT NULL** – Element Code.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Element description.
- `ELEMENT_POINTS` (NUMBER) **NOT NULL** – Element point value.
- `TRX_CODE` (VARCHAR2) – Transaction code to post element revenue manualy to trust account.
- `DISPLAY_SEQ` (NUMBER) – Display Order to show on statement.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_ELEMENTS.RESORT **constraint** OPERA.OVOS_ELEMENTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_ELEMENTS.ELEMENT_CODE **constraint** OPERA.OVOS_ELEMENTS.ELEMENT_CODE (confidence 0.9)