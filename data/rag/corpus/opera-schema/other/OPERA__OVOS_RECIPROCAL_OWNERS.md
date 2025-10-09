# OPERA.OVOS_RECIPROCAL_OWNERS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Resv_name_id of the Owner reservation
- `ARRIVAL` (DATE) **NOT NULL** – Arrival of the reservation
- `DEPARTURE` (DATE) **NOT NULL** – Departure of the reservation
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created
- `UNIT` (VARCHAR2) **NOT NULL** – Actual unit of the Owner
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Contract_id for the Owner who is in staying in someone else's room

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_RECIPROCAL_OWNERS.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_RECIPROCAL_OWNERS.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)