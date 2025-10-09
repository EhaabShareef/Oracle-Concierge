# OPERA.OPERA_SHELL

## Columns
- `NAME` (VARCHAR2) **NOT NULL** – Name of the Shell.
- `VERSION` (VARCHAR2) – OPERA version for which the shell is created.
- `UPLOAD_DATE` (DATE) **NOT NULL** – DateTime stamp when the upload was performed.
- `SYS_LOB` (CLOB) – Data from insert_sys.sid
- `CRO_LOB` (CLOB) – Data from insert_cro.sid
- `CHN_LOB` (CLOB) – Data from insert_chn.sid
- `PRP_LOB` (CLOB) – Data from insert_prp.sid
- `REP_LOB` (CLOB) – Data from insert_rep.sid
- `STATUS` (NUMBER) – Usage indicator for the property shell record.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `TEMPLATE_YN` (VARCHAR2)

## Synonyms
- opera (weight 4.789999999999991)