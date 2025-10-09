# OPERA.TASK_TRANSLATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `LAST_UPDATED_DATE` (DATE) – Last Updated Date
- `LAST_UPDATED_BY` (NUMBER) – Employee who updated the record last
- `TASK_CODE` (NUMBER) **NOT NULL** – Task Code in TASKS table
- `NOTES` (VARCHAR2) – Notes for the task translated
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code in which this record is translated
- `DESCRIPTION` (VARCHAR2) – Description of the task in the language translated

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TASK_TRANSLATION.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.TASK_TRANSLATION.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)