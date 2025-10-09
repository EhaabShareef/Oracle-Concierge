# OPERA.ROOM_INSPECTION_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `WO_GENERATED` (NUMBER) – If the inspection turned out to a task this will be  the work_order_no generated
- `TASK_CODE` (NUMBER) – Task code of the work order generated
- `RI_TEMPLATE_ID` (NUMBER) **NOT NULL** – Template id of which is selected for this inspection
- `RI_ID` (NUMBER) **NOT NULL** – Room inspection id,  link between header and detail table
- `RI_QUESTION_ID` (NUMBER) **NOT NULL** – Question id picked from the tempalte
- `QUESTION_TYPE` (VARCHAR2) – Question type
- `RI_QUESTION_SEQ` (NUMBER) – Internal sequence number
- `RI_ANSWER_VALUE` (NUMBER) – 1 - Yes , 0 - No
- `RI_ANSWER_NOTE` (VARCHAR2) – Notes from the employee who does the inspection
- `RI_POINTS_ACHIEVED` (NUMBER) – No. of points achieved for this answer to the question
- `RI_QUALITY_LEVEL` (NUMBER) – Quality level of the answer - High ,Low ,Medium etc...

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.SURVEY_TEMPLATE.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RI_TEMPLATE_ID **constraint** OPERA.SURVEY_TEMPLATE.SURVEY_TEMPLATE_ID (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.RI_QUALITY_LEVELS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RI_QUALITY_LEVEL **constraint** OPERA.RI_QUALITY_LEVELS.RI_QUALITY_LEVEL_SEQ (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.ROOM_INSPECTIONS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RI_ID **constraint** OPERA.ROOM_INSPECTIONS.RI_ID (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.WORK_ORDERS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.WO_GENERATED **constraint** OPERA.WORK_ORDERS.WO_NUMBER (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.RESORT **constraint** OPERA.TASKS.RESORT (confidence 0.9)
- OPERA.ROOM_INSPECTION_DETAILS.TASK_CODE **constraint** OPERA.TASKS.TASK_CODE (confidence 0.9)