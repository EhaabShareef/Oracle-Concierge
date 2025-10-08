# OPERA.FB$AGENDA_REVENUE

## Columns
- `FBA_ID` (NUMBER) **NOT NULL** – Agenda ID (Foreign Key to FB_AGENDA)
- `REV_TYPE` (VARCHAR2) **NOT NULL** – Revenue Type
- `REV_GROUP` (VARCHAR2) – Revenue Group
- `ORDER_BY` (NUMBER) – Display Order
- `BUDGET_REVENUE` (NUMBER) – Budgeted Revenue by Revenue Type
- `EXPECTED_REVENUE` (NUMBER) – Expected Revenue by Revenuye Type
- `CUSTOM_YN` (VARCHAR2) **NOT NULL** – Custom Revenue Type
- `LAPTOP_CHANGE` (NUMBER) – Laptop Change Indicator
- `INSERT_DATE` (DATE) – Date this record was inserted
- `INSERT_USER` (NUMBER) – User that inserted this record
- `UPDATE_DATE` (DATE) – Date this record was updated
- `UPDATE_USER` (NUMBER) – User that updated this record
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FB$AGENDA_REVENUE.FBA_ID **constraint** OPERA.FB$AGENDA.FBA_ID (confidence 0.9)