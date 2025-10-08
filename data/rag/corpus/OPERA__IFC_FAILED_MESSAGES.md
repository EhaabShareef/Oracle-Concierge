# OPERA.IFC_FAILED_MESSAGES

## Columns
- `ID` (NUMBER) **NOT NULL** – Message ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code
- `IFC_CTRL_ID` (NUMBER) **NOT NULL** – Interface ID of the interface.
- `ACTION_NAME` (VARCHAR2) – Message action name
- `MESSAGE` (CLOB) – Message content
- `RETRY_COUNT` (NUMBER) – Number of times a message was reprocessed.
- `INSERT_USER` (NUMBER) **NOT NULL** – Inserted by user.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Updated by user.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update date.
- `REPROCESSED_YN` (VARCHAR2) – Flag identifies whether the message was reprocessed.

## Synonyms
- opera (weight 4.789999999999991)