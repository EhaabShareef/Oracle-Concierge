# OPERA.OPERA_SESSION

## Columns
- `INST_ID` (NUMBER) **NOT NULL** – Oracle Instance ID of the login session.
- `SID` (NUMBER) **NOT NULL** – Oracle SID of the login session.
- `OPERA_SID` (NUMBER) – Opera SID (pms_p.get_operasid) of the session.
- `OPERA_USER` (VARCHAR2) – Opera User Name.
- `OPERA_RESORT` (VARCHAR2) – Opera Login Resort/CRO.
- `SERIAL#` (NUMBER) – Oracle serial# of the login session.
- `JSESSIONID` (VARCHAR2) – Java session ID of the browser window.
- `TERMINAL` (VARCHAR2) – OPERA terminal of the session.
- `APPSERVER` (VARCHAR2) – Application server name of the session.
- `INSERT_DATE` (DATE) – The date the record was created.
- `OS_PID` (VARCHAR2) – Operating system process identifier.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)