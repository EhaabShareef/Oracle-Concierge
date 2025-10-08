# OPERA.RESORT_HK_EMPLOYEES

## Columns
- `EMP_ID` (VARCHAR2) **NOT NULL** – Unique ID for the employee.Can be short name.
- `HK_SECTION_CODE` (VARCHAR2) – Indicates the section to which employee belongs.
- `EMP_NAME` (VARCHAR2) **NOT NULL** – Name of the employee
- `FLOOR` (VARCHAR2) – Default assigned floor for the employee
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `AVAILABLE` (VARCHAR2) – Indicates if Employee is available for task assignment.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DAY1` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Sunday.
- `DAY2` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Monday.
- `DAY3` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Tuesday.
- `DAY7` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Saturday.
- `JOB_CODE` (VARCHAR2) – Employee job title code. Corresponds to configured job titles.
- `PHONE_NO` (VARCHAR2) – Phone number to send an SMS Text message.
- `APP_USER_ID` (NUMBER) – Application User ID of the employee.
- `BUILDING` (VARCHAR2) – Default Assigned Building for the employee.
- `DAY5` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Thursday.
- `DAY6` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Friday.
- `DAY4` (VARCHAR2) – 'Y' or NULL indicates employee is scheduled to work on Wednesday.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_ATTENDANT_SCHEDULES.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)
- OPERA.HK_ATTENDANT_SCHEDULES.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK_EMP.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)
- OPERA.RESORT_HK_DAILY_TASK_EMP.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)
- OPERA.RESORT_HK_EMPLOYEE_POINTS.EMP_ID **constraint** OPERA.RESORT_HK_EMPLOYEES.EMP_ID (confidence 0.9)
- OPERA.RESORT_HK_EMPLOYEE_POINTS.RESORT **constraint** OPERA.RESORT_HK_EMPLOYEES.RESORT (confidence 0.9)