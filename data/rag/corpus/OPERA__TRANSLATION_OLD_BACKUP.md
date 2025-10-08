# OPERA.TRANSLATION_OLD_BACKUP

> SID table.

## Columns
- `TERM_CODE` (VARCHAR2) **NOT NULL** – Message Code
- `TERM_TYPE` (VARCHAR2) **NOT NULL** – Message Type
- `VERSION` (VARCHAR2) **NOT NULL** – Build / Revision of when message was created
- `TERM_TEXT` (VARCHAR2) – Message
- `TERM_COMMENT` (VARCHAR2) – Comments
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language code of the message
- `CREATED_BY` (VARCHAR2) – User Name of the person who created the message.
- `CREATE_DATE` (DATE) – Date the message was created
- `UPDATED_BY` (VARCHAR2) – User Name of the person who updated the message.
- `UPDATE_DATE` (DATE) –  - Retrofitted
- `OBJECT_NAME` (VARCHAR2) – Name of the object where message is held

## Synonyms
- opera (weight 4.789999999999991)