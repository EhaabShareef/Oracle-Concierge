# OPERA.FB$AGENDA_RESOURCE

## Columns
- `FBA_ID` (NUMBER) **NOT NULL** – Agenda ID (Foreign Key to FB_AGENDA)
- `RESOURCE_CODE` (VARCHAR2) **NOT NULL** – Resource Code
- `RESOURCE_NAME` (VARCHAR2) **NOT NULL** – Resource Name
- `QUANTITY` (NUMBER) – Quantity
- `LAPTOP_CHANGE` (NUMBER)
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was inserted
- `INSERT_USER` (NUMBER) **NOT NULL** – User that inserted this record
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated
- `UPDATE_USER` (NUMBER) **NOT NULL** – User that updated this record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FB$AGENDA_RESOURCE.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)