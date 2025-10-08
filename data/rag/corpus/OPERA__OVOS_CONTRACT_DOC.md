# OPERA.OVOS_CONTRACT_DOC

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract ID.
- `DOC_TYPE` (VARCHAR2) **NOT NULL** – Document type.
- `DESCRIPTION` (VARCHAR2) – Description.
- `RECEIVED_DATE` (DATE) – Received Date of Document.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_DOC.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_DOC.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)