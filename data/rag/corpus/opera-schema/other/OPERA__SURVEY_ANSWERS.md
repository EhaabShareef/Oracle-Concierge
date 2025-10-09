# OPERA.SURVEY_ANSWERS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `QUESTION_ID` (NUMBER) **NOT NULL** – Link ID to SURVEY_QUESTIONS table
- `ANSWER_ID` (NUMBER) **NOT NULL** – Primary Key from Sequence
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Answer Description
- `ORDER_BY` (NUMBER) – Display Sequence
- `SCORE` (NUMBER) – Score Value for an answer
- `INSERT_USER` (NUMBER) – User who created this record
- `UPDATE_DATE` (DATE) – Date this record was updated
- `UPDATE_USER` (NUMBER) – User who updated this record
- `GUID` (RAW) – Unique Row Identifier.
- `INSERT_DATE` (DATE) – Date this record was created

## Synonyms
- opera (weight 4.789999999999991)