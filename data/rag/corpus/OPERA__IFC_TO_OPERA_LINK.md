# OPERA.IFC_TO_OPERA_LINK

> Stores information on OXI / OXI-Hub schemas on remote instances (for Updates)

## Columns
- `IFC_TYPE` (VARCHAR2) **NOT NULL** – Interface Type.
- `DB_LINK_NAME` (VARCHAR2) – Database Link Name.
- `ALIAS` (VARCHAR2) – Remote Database Alias.
- `USER_ID` (VARCHAR2) – Remote User Login Name.
- `PASSWORD` (VARCHAR2) – Remote User Password.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `INSTANCE_NAME` (VARCHAR2) – Name of the remote database instance
- `PORT` (NUMBER) – Port on which the listener for remote database is listening
- `COMMENTS` (VARCHAR2) – Any other meaningful information about the remote database
- `HOST_NAME` (VARCHAR2) – Name/IP Address of the server where the remote database is running

## Synonyms
- opera (weight 4.789999999999991)