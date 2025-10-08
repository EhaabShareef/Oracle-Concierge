# OPERA.RESERVATION_PRINTLOG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – reservation_name_id that the records belong to.
- `PRINTLOG_SEQNO` (NUMBER) **NOT NULL** – printing Transaction Number in sequence
- `INSERT_TERMINAL` (VARCHAR2) – Terminal where we can send Error messages using netsend in thick and AUDSID for thin to send broadcast
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `PRINT_TEXT` (VARCHAR2) – Text Message to be printed
- `PRINT_RETRIES` (NUMBER) – Number of retries before successful printing
- `PRINTED_YN` (VARCHAR2) – indicates if record was sucessfully printed

## Synonyms
- opera (weight 4.789999999999991)