# OPERA.NAME$DEPT_NOTES

## Columns
- `NOTE_ID` (NUMBER) **NOT NULL** – Internal note id.
- `NAME_ID` (NUMBER) **NOT NULL** – Link to name id.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Code for the note.
- `RESORT` (VARCHAR2) **NOT NULL** – Property to which the note belong to. For global note the value is '_GLOBAL'
- `SHORT_NOTE` (VARCHAR2) – Short note.
- `LONG_NOTE` (VARCHAR2) – Long note.
- `APPROVAL_SUB_DATE` (DATE) – Date it was submitted for approval.
- `APPROVAL_DATE` (DATE) – Date the note was approved.
- `APPROVAL_USER_ID` (NUMBER) – User who approved the note.
- `RESORT_LAST_UPDATED` (VARCHAR2) – Last resort which changed the note.
- `INSERT_DATE` (DATE) – Insert date.
- `INSERT_USER` (NUMBER) – Insert user.
- `UPDATE_DATE` (DATE) – Update date.
- `UPDATE_USER` (NUMBER) – Update user.
- `STATUS_FLG` (VARCHAR2) – Status Flag. I (Initial), S (submit for approval),  A (approved) , R (Rejected).
- `INACTIVE_DATE` (DATE) – Date the record was inactivated.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)