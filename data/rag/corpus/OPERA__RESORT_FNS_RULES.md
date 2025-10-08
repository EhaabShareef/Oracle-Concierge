# OPERA.RESORT_FNS_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `MIN_OCCUPANCY` (NUMBER) **NOT NULL** – Minimum Occupancy Level.
- `MAX_OCCUPANCY` (NUMBER) **NOT NULL** – Maximum Occupancy Level.
- `FNS_AMOUNT` (NUMBER) – Flat Reimbursement Amount for each Free Nights Stay Reservation.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CALCULATION_TYPE` (VARCHAR2) **NOT NULL** – Calculation Type: [F] -Flat Reimbursement Amount, [A] - % of Average Daily Rate
- `ADR_PERCENTAGE` (NUMBER) – % of Average Daily Rate that should be used as the Reimbursement amount for each Free Nights Stay Reservation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_FNS_RULES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)