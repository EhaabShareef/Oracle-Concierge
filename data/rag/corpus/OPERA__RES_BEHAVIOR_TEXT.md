# OPERA.RES_BEHAVIOR_TEXT

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `CODE` (VARCHAR2) **NOT NULL** – Message ID.
- `INTERFACE` (VARCHAR2) **NOT NULL** – Interface for this message.
- `BEHAVIOR` (VARCHAR2) **NOT NULL** – Possible values: [F]orce, [S]ave local or [R]e-Check.
- `CUSTOM_TEXT` (VARCHAR2) – Message Text to be displayed.
- `ERROR_TEXT_TYPE` (VARCHAR2) – Possible values: [1] Text 1, [2] Text 2, [3] Custom text.

## Synonyms
- opera (weight 4.789999999999991)