# OPERA.RESORT_CORPORATE_INFO

## Columns
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `CORPORATE_INFO_TYPE` (VARCHAR2) **NOT NULL** – Identifies the type of Corporate Information. Possible values: BUSINESS_UNIT, DEPARTMENT_CODE, DIVISION, OPERATING_UNIT.
- `PRIMARY_YN` (VARCHAR2) – Identifies the primary corporate information code, there will be one code per property and corporate info type combination.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CORPORATE_INFO_CODE` (VARCHAR2) **NOT NULL** – Code of the property's corporate information.

## Synonyms
- opera (weight 4.789999999999991)