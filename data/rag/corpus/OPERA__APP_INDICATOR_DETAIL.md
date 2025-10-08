# OPERA.APP_INDICATOR_DETAIL

## Columns
- `INDICATOR_ID` (VARCHAR2) **NOT NULL** – Primary identifier for the record. This column stores a GUID value.
- `INDICATOR_CODE` (VARCHAR2) **NOT NULL** – Indicator code links to sid data in the header record.
- `RESORT` (VARCHAR2) – Property code.
- `DEPT_ID` (VARCHAR2) – Department ID.
- `DISPLAY_STATUS` (VARCHAR2) – Display status is programer defined status.
- `DISPLAY_VALUE` (VARCHAR2) – Value to be displayed.
- `BKCOLOR` (VARCHAR2) – Background color.
- `FGCOLOR` (VARCHAR2) – Foreground color.
- `INSERT_USER` (NUMBER) – User which created the record.
- `INSERT_DATE` (DATE) – Date when it was created.
- `UPDATE_USER` (NUMBER) – User which updated the record.
- `UPDATE_DATE` (DATE) – Date when it was updated.
- `APP_SERV_POST_DATE` (DATE) – Date when it was last posted to the application server.
- `APP_SERV_PROCESS_MSG` (VARCHAR2) – Processing message if any.
- `REC_CLEAN_YN` (VARCHAR2)
- `INDCOLOR` (VARCHAR2)
- `DISPLAY_LINE1` (VARCHAR2) – Display Line 1 on the indicator.
- `DISPLAY_LINE2` (VARCHAR2) – Display Line 1 on the indicator.
- `ORDER_BY` (NUMBER) – Display seq no.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)