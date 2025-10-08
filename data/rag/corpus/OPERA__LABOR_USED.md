# OPERA.LABOR_USED

## Columns
- `DURATION_WORKED` (NUMBER) **NOT NULL** – Amout of time worked
- `LABOR_COST` (NUMBER) – Cost of the labor as it was at the time of work
- `USER_ID` (NUMBER) **NOT NULL** – Employee who has worked on this
- `WO_NUMBER` (NUMBER) **NOT NULL** – Work order number on which this labor was used
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `UOT_CODE` (VARCHAR2) **NOT NULL** – Unit of time that is used along with duration_worked
- `LABOR_USED_SEQ_NO` (NUMBER) **NOT NULL** – A unique number that is generated for every row of labor_used
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_DATE` (DATE) – The date the record was modified
- `LABOR_USED_DATE` (DATE) **NOT NULL** – Date on which workorder  was  worked on
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `HOURLY_RATE` (NUMBER) – Hourly rate of the employee who worked on it ( this rate is the rate at the time the work was done)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LABOR_USED.WO_NUMBER **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)
- OPERA.LABOR_USED.RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)