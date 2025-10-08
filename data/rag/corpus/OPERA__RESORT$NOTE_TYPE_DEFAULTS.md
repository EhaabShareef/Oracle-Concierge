# OPERA.RESORT$NOTE_TYPE_DEFAULTS

## Columns
- `NOTE_TYPE` (VARCHAR2) **NOT NULL** – Classify the notes in different groups such as Account, Booking, Activity etc.
- `NOTE_CODE` (VARCHAR2) **NOT NULL** – Note Codes under each type. Eg General Notes, Reservation Notes, Marketing Notes etc.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – resort for which the default note text record.
- `DEFAULT_NOTE_TEXT` (VARCHAR2) – Default note text.
- `INSERT_USER` (NUMBER) – The user who created the default note text record.
- `INSERT_DATE` (DATE) – The date when the default note text record was created.
- `UPDATE_USER` (NUMBER) – The user who changed the default note text record.
- `UPDATE_DATE` (DATE) – The date when the default note text record was updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.NOTE_TYPE **constraint** OPERA.NOTE$TYPES.NOTE_TYPE (confidence 0.9)
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.NOTE_CODE **constraint** OPERA.NOTE$TYPES.NOTE_CODE (confidence 0.9)
- OPERA.RESORT$NOTE_TYPE_DEFAULTS.CHAIN_CODE **constraint** OPERA.NOTE$TYPES.CHAIN_CODE (confidence 0.9)