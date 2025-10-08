# OPERA.GDS_RATE_MEAL_PLANS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `RATE_CODE` (VARCHAR2) **NOT NULL** – Rate Code.
- `MEALPLAN_CODE` (VARCHAR2) **NOT NULL** – Meal Plan Code for rate.
- `INSERT_DATE` (DATE) **NOT NULL** – Date when record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date when record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated the record last time.
- `GDS_HOST` (VARCHAR2) **NOT NULL** – Channel.
- `BREAKFAST_INCL_YN` (VARCHAR2) – Indicates if Meal Plan is available for breakfast or not.
- `LUNCH_INCL_YN` (VARCHAR2) – Indicates if Meal Plan is available for lunch or not.
- `DINNER_INCL_YN` (VARCHAR2) – Indicates if Meal Plan is available for dinner or not.
- `INCLUDED_YN` (VARCHAR2) **NOT NULL** – Flag to indicate Meal Plan is included in rate or not.

## Synonyms
- opera (weight 4.789999999999991)