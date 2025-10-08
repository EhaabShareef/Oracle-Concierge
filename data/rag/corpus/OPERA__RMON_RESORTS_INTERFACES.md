# OPERA.RMON_RESORTS_INTERFACES

## Columns
- `SITE_CODE` (VARCHAR2) **NOT NULL** – Site Code.
- `REMOTE_RESORT` (VARCHAR2) **NOT NULL** – Name of the resort of the site.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface Id of the site.
- `STATUS` (VARCHAR2) – Status of the Interface and Resort combination.
- `STARTED` (DATE) – States the started date and time.
- `STOPPED` (DATE) – States the stopped date and time.
- `LAST_UPDATED` (DATE) – Date and time of last update.
- `ERROR_MESSAGE` (VARCHAR2) – Error Message Text.
- `VERSION` (VARCHAR2) – Version.
- `LAST_SENT_STATUS` (VARCHAR2) – Last sent status of the interface.
- `LAST_SENT_DATE` (DATE) – Last sent date of the interface.
- `INACTIVE_DATE` (DATE) – Inactive Date.
- `MONITOR_STATUS` (VARCHAR2) – Status of the interface. Possible values are NULL / DISABLED / UNINSTALLED.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.

## Synonyms
- opera (weight 4.789999999999991)