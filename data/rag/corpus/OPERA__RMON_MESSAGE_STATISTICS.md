# OPERA.RMON_MESSAGE_STATISTICS

## Columns
- `SITE_CODE` (VARCHAR2) – Site Code.
- `SNAP_ID` (VARCHAR2) – Snapshot Id.
- `SNAP_FROM` (DATE) – Snapshot begin Date.
- `SNAP_TO` (DATE) – Snapshot end date.
- `INTERFACE_ID` (VARCHAR2) – Interface Id.
- `REMOTE_RESORT` (VARCHAR2) – Remote Resort.
- `TOTAL_EXT_SUCCESS` (NUMBER) – Total success in external system.
- `TOTAL_EXT_FAILED` (NUMBER) – Total failures in external system.
- `TOTAL_MESSAGE_COUNT` (NUMBER) – Total count of message.
- `TOTAL_WAIT_MAX` (NUMBER) – Total maximum wait.
- `TOTAL_WAIT_MIN` (NUMBER) – Total minimum wait.
- `TOTAL_WAIT_MEAN` (NUMBER) – Total Mean wait.
- `TOTAL_WAIT_LAST` (NUMBER) – Total last wait.
- `TOTAL_ELAPSED_MAX` (NUMBER) – Total maximum elapsed time.
- `TOTAL_ELAPSED_MIN` (NUMBER) – Total minimum elapsed time.
- `TOTAL_ELAPSED_MEAN` (NUMBER) – Total elapsed mean time.
- `TOTAL_GENERATED` (NUMBER) – Total generated messages.
- `PRIORITY` (VARCHAR2) – Priority of messages.
- `INSERT_DATE` (DATE) – Insert Date of the statistic. Used to order the entries.
- `TOTAL_SUCCESS` (NUMBER) – Total success message.
- `TOTAL_FAILED` (NUMBER) – Total Messages failed.
- `MESSAGE_TYPE` (VARCHAR2) – Message Type.
- `STATISTIC_TYPE` (VARCHAR2) – Internally maintained value. Possible values are RECEIPT / INBOUND / OUTBOUND / DELIVERY

## Synonyms
- opera (weight 4.789999999999991)