# OPERA.RESERVATION_COMMENT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_COMMENT_ID` (NUMBER) **NOT NULL** – Part of the primary key for this table.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Part of the the primary key for this table.
- `COMMENT_TYPE` (VARCHAR2) – Type of the comment on the reservation
- `COMMENTS` (VARCHAR2) – This is a free text column.
- `INSERT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `DML_SEQ_NO` (NUMBER) – Internal
- `NOTE_CODE` (VARCHAR2) – Note code from which trace was originally created.
- `EXTERNAL_COMMENT_ID` (VARCHAR2) – Unique ID in External System.
- `NOTE_TITLE` (VARCHAR2) – Title of the Reservation Comment/Note.
- `NOTE_RESORT` (VARCHAR2) – Resort code from which trace was originally created. I can have current resort value (Inter note) or _GLOBAL for global note.
- `INTERNAL_YN` (VARCHAR2) – Indicates if this comment should be shown to guest.
- `USER_MODIFIABLE_YN` (VARCHAR2) – Indicates if a useris allowed to modify this record after it has been created. NULL will be treated as Y.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_COMMENT.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.RESERVATION_COMMENT.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)