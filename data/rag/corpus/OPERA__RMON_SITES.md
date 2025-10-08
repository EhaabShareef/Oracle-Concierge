# OPERA.RMON_SITES

## Columns
- `SITE_CODE` (VARCHAR2) **NOT NULL** – User defined Site code representing a site.
- `SITE_NAME` (VARCHAR2) – Name of the site.
- `IP_ADDRESS` (VARCHAR2) **NOT NULL** – IP Address of the site.
- `URL` (VARCHAR2) – Internally formed URL pointing to the site.
- `APP_SERVER_NAME` (VARCHAR2) – Application Server name. This is used to invoke the application of the remote site.
- `SNAP_ID` (VARCHAR2) – Last snapshot Id. This is updated during every attempt to gather statistics.
- `VERSION` (VARCHAR2) – Version of the site.
- `INACTIVE_DATE` (DATE) – Date on which the site was inactivated.
- `MONITOR_STATUS` (VARCHAR2) – Status of the monitor
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.

## Synonyms
- opera (weight 4.789999999999991)