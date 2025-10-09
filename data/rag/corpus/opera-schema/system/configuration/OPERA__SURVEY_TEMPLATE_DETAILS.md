# OPERA.SURVEY_TEMPLATE_DETAILS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `SURVEY_TEMPLATE_DETAIL_ID` (NUMBER) **NOT NULL** – Detail ID.  Primary key
- `SURVEY_TEMPLATE_ID` (NUMBER) **NOT NULL** – Foreign key (SURVEY_TEMPLATE)
- `QUESTION_ID` (NUMBER) **NOT NULL** – QUESTION ID from SURVEY_QUESTIONS
- `QUESTION_TYPE` (VARCHAR2) **NOT NULL** – QUESTION TYPE from SURVEY_QUESTIONS
- `INSERT_DATE` (DATE) – Date this record was created
- `INSERT_USER` (NUMBER) – User who created this record
- `UPDATE_DATE` (DATE) – Date this record was updated
- `UPDATE_USER` (NUMBER) – User who updated this record
- `ORDER_BY` (NUMBER) – Question Display Sequence
- `GENERATE_TASK` (NUMBER) – QMS Task to generate based on Answer
- `ANSWER_REQUIRED_YN` (VARCHAR2) – Question must be answered

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SURVEY_TEMPLATE_DETAILS.RESORT **constraint** OPERA.SURVEY_TEMPLATE.RESORT (confidence 0.9)
- OPERA.SURVEY_TEMPLATE_DETAILS.SURVEY_TEMPLATE_ID **constraint** OPERA.SURVEY_TEMPLATE.SURVEY_TEMPLATE_ID (confidence 0.9)
- OPERA.SURVEY_TEMPLATE_DETAILS.RESORT **constraint** OPERA.SURVEY_QUESTIONS.RESORT (confidence 0.9)
- OPERA.SURVEY_TEMPLATE_DETAILS.QUESTION_ID **constraint** OPERA.SURVEY_QUESTIONS.QUESTION_ID (confidence 0.9)