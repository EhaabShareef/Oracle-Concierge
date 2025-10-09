# OPERA.STAGE_PROFILE_DEPT_NOTES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RESORT_NAME_ID` (VARCHAR2) **NOT NULL** – Internal property profile id.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Type of comment.
- `NOTE_RESORT` (VARCHAR2) **NOT NULL** – Property Code. For shared note the value is _GLOBAL.
- `SHORT_NOTE` (VARCHAR2) – Short note.
- `LONG_NOTE` (VARCHAR2) – Long Note
- `RESORT_LAST_UPDATED` (VARCHAR2) – Last property code which updated the note.
- `VALID_FLG` (VARCHAR2) – Valid status of the record.
- `ERROR_MSG` (VARCHAR2) – Error message text.
- `INACTIVE_DATE` (DATE) – Inactive date for the record.
- `APPROVAL_DATE` (DATE) – Approval date.

## Synonyms
- opera (weight 4.789999999999991)