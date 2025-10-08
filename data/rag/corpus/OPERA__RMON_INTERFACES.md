# OPERA.RMON_INTERFACES

## Columns
- `SITE_CODE` (VARCHAR2) **NOT NULL** – Identifies the Site by a unique name.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface Id of a site.
- `INACTIVE_DATE` (DATE) – Date on which it was inactivated.
- `MONITOR_STATUS` (VARCHAR2) – Status of the interface.
- `OUT_BOUND_YN` (VARCHAR2) – Y indicates that the interface will handle outbound messages.
- `EXPORT_YN` (VARCHAR2) – Y indicates that the interface will handle export messages.
- `LOOKUP_YN` (VARCHAR2) – Y indicates that the interface will handle lookups.
- `INTERFACE_TYPE` (VARCHAR2) – Type of the interface.
- `EXTERNAL_RESORT` (VARCHAR2) – Name of External Resort.
- `CAN_START_YN` (VARCHAR2) – Y indicates that it can be started.
- `CAN_STOP_YN` (VARCHAR2) – Y Indicates that it can be stopped.
- `CAN_RESTART_YN` (VARCHAR2) – Y Indicates that this can be restarted.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date of the entry.
- `INSERT_USER` (NUMBER) **NOT NULL** – User Inserted.
- `UPDATE_DATE` (DATE) **NOT NULL** – Updated Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User Updated.
- `IN_BOUND_YN` (VARCHAR2) – Y indicates that the interface will handle inbound messages.

## Synonyms
- opera (weight 4.789999999999991)