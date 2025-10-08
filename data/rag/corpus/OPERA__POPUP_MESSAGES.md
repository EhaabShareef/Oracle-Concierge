# OPERA.POPUP_MESSAGES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this current popup message belong to.
- `MESSAGE_CODE` (VARCHAR2) **NOT NULL** – SID Data
- `MODULE_MODE` (VARCHAR2) **NOT NULL** – Mode in which module has been open.
- `DESCRIPTION` (VARCHAR2) – Description of current popup message.
- `HIDE_YN` (VARCHAR2) **NOT NULL** – Indicate if we need to hide message
- `DEFAULT_VALUE` (VARCHAR2) – Default value of message when it is hidden.
- `MESSAGE_TYPE` (VARCHAR2) **NOT NULL** – Defines how to display the message: GLD_MESSAGE, GLD_ASK_YES_NO (default=Yes), GLD_ASK_NO_YES (default=No)
- `LOV_CLAUSE` (VARCHAR2) – Stores SQL statement which is used for List of Values during run time..
- `MESSAGE_DESCRIPTION` (VARCHAR2) – Contains message text from TRANSLATION table associated with current popup message.
- `USED_IN_APP` (VARCHAR2) – Stores the application code for which this popup message is used.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `MODULE` (VARCHAR2) **NOT NULL** – Name of the module from which we call this message.

## Synonyms
- opera (weight 4.789999999999991)