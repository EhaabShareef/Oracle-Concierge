# OPERA.GDS_PROP_UPLOAD

## Columns
- `PROP_UPD_ID` (NUMBER) **NOT NULL** – Property update id.
- `RESORT` (VARCHAR2) **NOT NULL** – Resort.
- `STATUS` (VARCHAR2) **NOT NULL** – Property upload status.
- `CATEGORY_TYPE` (VARCHAR2) **NOT NULL** – Property upload category.
- `SUBCATEGORY_TYPE` (VARCHAR2) **NOT NULL** – Property upload subCategory.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update user.
- `FLAG` (VARCHAR2) – Flag which indicates what kind of message is ( Business Event or Initial Upload or Error Reprocess).
- `PROP_DATA1` (VARCHAR2) – Any additional information.
- `PROP_DATA2` (VARCHAR2) – Any additional Information.
- `PROP_DATA3` (VARCHAR2) – Any additional information.
- `ACTION_CODE` (VARCHAR2) – Action code can be INSERT or UPDATE or DELETE.
- `PROP_DATA4` (VARCHAR2) – Any additional information.
- `INITIAL_UPLOAD_YN` (VARCHAR2) – Flag to indicate initial upload or not.

## Synonyms
- opera (weight 4.789999999999991)