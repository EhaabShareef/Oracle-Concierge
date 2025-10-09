# OPERA.NOTE$TYPES

## Columns
- `NOTE_TYPE` (VARCHAR2) **NOT NULL** – Classify the notes in different groups such as Account, Booking, Activity etc
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Note Codes under each type. Eg General Notes, Reservation Notes, Marketing Notes etc
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of Note Code
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `ORDER_BY` (NUMBER) – Seq number to display
- `CAN_DELETE_YN` (VARCHAR2) – OPERA Default Note Type that can not be deleted
- `INTERNAL_YN` (VARCHAR2) – Identifies a NoteTtype as Internal which will default the Internal Flag on Notes.
- `DEFAULT_YN` (VARCHAR2) – Indicates the default Note Type per NOTE_TYPE.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NOTE_CLASS` (VARCHAR2) – User defined note class.
- `DEPT_NOTE_YN` (VARCHAR2) – Indicate if the note is for departments.
- `HELP_TEXT` (VARCHAR2) – Hel text for notes.
- `DEFAULT_NOTE_TEXT` (VARCHAR2) – Stores the default note text.
- `WEB_PROPOSAL_YN` (VARCHAR2) – Determines if notes of this note type will be included in the webProposal XML.
- `DEFAULT_NOTE_TEXT_YN` (VARCHAR2) – Specifies if the note type has default note to be populated when selected.
- `OVERRIDE_INTERNAL` (VARCHAR2) – Changing internal_yn is allowed for Y and changing internal_yn is not allowed for N while creating/modifying notes.
- `GLOBAL_YN` (VARCHAR2) – Can a global note be created for this note code or not.
- `PROTECT_DESCRIPTION_YN` (VARCHAR2) – Indicates whether the description can be modified by the user or not
- `NOTIFICATION_AREAS` (VARCHAR2) – Default areas where a notification should be shown. Possible values are 'PROFILE', 'CHECK IN', 'RESERVATION', 'CHECK OUT', 'NEVER'.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.NOTE_TYPE **constraint** OPERA.NOTE$TYPES.NOTE_TYPE (confidence 0.9)
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.NOTE_CODE **constraint** OPERA.NOTE$TYPES.NOTE_CODE (confidence 0.9)
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.CHAIN_CODE **constraint** OPERA.NOTE$TYPES.CHAIN_CODE (confidence 0.9)