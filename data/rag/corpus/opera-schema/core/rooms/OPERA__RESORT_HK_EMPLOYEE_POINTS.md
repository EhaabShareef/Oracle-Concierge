# OPERA.RESORT_HK_EMPLOYEE_POINTS

## Columns
- `POINTS_DATE` (DATE) **NOT NULL** – Date the points were allocated
- `EMP_ID` (VARCHAR2) **NOT NULL** – Employee id for the allocated points
- `POINTS` (NUMBER) **NOT NULL** – Number of points
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `EMP_NAME` (VARCHAR2) – Employee name

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT_HK_EMPLOYEE_POINTS.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)
- OPERA.RESORT_HK_EMPLOYEE_POINTS.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)