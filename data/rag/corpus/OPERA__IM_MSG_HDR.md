# OPERA.IM_MSG_HDR

## Columns
- `RECORD_ID` (NUMBER) **NOT NULL** – Internal key to the column.
- `RESORT` (VARCHAR2) **NOT NULL** – Property for which the record is created.
- `REF_TYPE` (VARCHAR2) **NOT NULL** – Type of reference.
- `REF_CODE` (VARCHAR2) **NOT NULL** – Code for which the record is created.
- `PROCESS_END_TIME` (TIMESTAMP(6)) – Time when process ended.
- `PROCESS_START_MILLISTIME` (NUMBER) – Internal system millisecond time with respect to GMT. Used by Inmotion message.
- `PROCESS_END_MILLISTIME` (NUMBER) – Internal system millisecond time with respect to GMT. Used by Inmotion message.
- `STATUS` (VARCHAR2) **NOT NULL** – Status of the record. Valid values are NEW,READY, PROCESSING, SUCCESS, FAILED.
- `REQUEST_ID` (NUMBER) – Message request  ID.
- `REQUEST_FAILED_COUNT` (NUMBER) – Number of times the message has failed.
- `REQUEST_FAILED_CODE` (VARCHAR2) – Code for failure.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `PROCESS_START_TIME` (TIMESTAMP(6)) – Time when process started.

## Synonyms
- opera (weight 4.789999999999991)