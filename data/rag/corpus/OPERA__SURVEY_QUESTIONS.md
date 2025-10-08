# OPERA.SURVEY_QUESTIONS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `QUESTION_ID` (NUMBER) **NOT NULL** – Primary Key from Sequence
- `QUESTION_TYPE` (VARCHAR2) **NOT NULL** – Question Type: ACTIVITY, PALM, RESERVATION, etc.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Question Description
- `ORDER_BY` (NUMBER) – Display Sequence
- `INSERT_DATE` (DATE) – Date this record was created
- `INSERT_USER` (NUMBER) – User who created this record
- `UPDATE_DATE` (DATE) – Date this record was updated
- `UPDATE_USER` (NUMBER) – User who updated this record

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.SURVEY_TEMPLATE_DETAILS.RESORT **constraint** OPERA.SURVEY_QUESTIONS.RESORT (confidence 0.9)
- OPERA.SURVEY_TEMPLATE_DETAILS.QUESTION_ID **constraint** OPERA.SURVEY_QUESTIONS.QUESTION_ID (confidence 0.9)