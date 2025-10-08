# OPERA.IFC_WAKE

## Columns
- `COMMAND` (VARCHAR2) – Interface command for wake up calls
- `RESULT` (VARCHAR2) – Result of a wake up call
- `FAIL_CAUSE` (VARCHAR2) – Tells us why the wake up call failed if it is failed
- `ROOM_NUM` (VARCHAR2) **NOT NULL** – Room number for which wake up call is set
- `LINE_NUM` (VARCHAR2) – Line  number for which wake up call is set
- `WAKE_DATE` (DATE) **NOT NULL** – Date for which wake up call is set
- `SET_TIME` (DATE) – Time at which the wake up call was entered
- `SET_LOGIN` (VARCHAR2) – User who entered the wake up call
- `RES_DATE` (DATE) – The date when the wakeup call was processed.
- `RES_TIME` (DATE) – The time when the wakeup call was processed.
- `RES_LOGIN` (VARCHAR2) – Logged in user.
- `WAKE_RETRY` (NUMBER) – Retry Count.
- `WAKE_START` (VARCHAR2) – Start time of the wakeup call (normally 3 minutes before).
- `GROUP_CODE` (VARCHAR2) – The group code to which the guest belongs
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `EXTN_NUM` (VARCHAR2) – Extension number
- `SPECIAL_INSTRUCTIONS` (VARCHAR2) – Special Instructions.
- `RESV_NAME_ID` (NUMBER) – Internal ID for the reservation this record applies to.
- `WAKEUP_CALL_ID` (NUMBER) – Unique Sequence Number for each Wakeup Call.
- `FOLLOW_UP_CALL_YN` (VARCHAR2) – Flag to indicate the Follow up Wakeup Call.
- `PARENT_CALL_ID` (NUMBER) – Links to WAKEUP_CALL_ID.
- `WAKE_LANG` (VARCHAR2) – Language Code.
- `SET_DATE` (DATE) – Date on which the wake up call was entered
- `WAKE_DEST` (VARCHAR2) – Links to IFC_CTRL.ROW_ID of the interface that this wake up call is being sent to. Can be NULL when there is no such interface configured.
- `WAKE_TIME` (DATE) **NOT NULL** – Time for which wake up call is set
- `EXTN_TYPE` (VARCHAR2) – Extension Type. ( Linked to the column FKT_LOGO in ifc_ctrl table ).

## Synonyms
- opera (weight 4.789999999999991)