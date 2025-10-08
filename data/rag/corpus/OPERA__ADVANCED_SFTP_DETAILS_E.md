# OPERA.ADVANCED_SFTP_DETAILS_E

> This table supports the advanced delivery sftp functionality for on premise OPERAV5.

## Columns
- `MSG_ID` (NUMBER) **NOT NULL** – Primary Key Column For identifying record.
- `SFTP_HOST` (VARCHAR2) – Host name of the SFTP Server.
- `SFTP_USER` (VARCHAR2) – User name for the SFTP Server.
- `SFTP_PWD` (VARCHAR2) – Password for the SFTP Server.
- `SFTP_PROXY` (VARCHAR2) – Proxy for the SFTP Server.
- `SFTP_PRIVATE_KEY` (BLOB) – Private Key for the SFTP Server.
- `FILE_CLOB` (CLOB) – Export File to be sent.
- `FILE_BLOB` (BLOB) – Export File to be sent.
- `FILE_URL` (VARCHAR2) – URL From which to fetch file.
- `SFTP_DIRECTORY` (VARCHAR2) – Directory within the SFTP Server.
- `FILE_NAME` (VARCHAR2) – File Name of the export file.
- `REMOVE_FILE_YN` (VARCHAR2) – Remove File on Success.
- `ERROR_STACK` (VARCHAR2) – The Error Output from the server.
- `ERROR_TEXT` (VARCHAR2) – Server Error Text.
- `SUCCESS_YN` (VARCHAR2) – Status of the Sftp Transfer
- `RETURN_VALUE` (NUMBER) – Return Value from SFTP Transfer
- `SAFE_CREATE_CHAR` (VARCHAR2) – Safe Create Character for appending to file name.
- `SFTP_PRIVATE_KEY_PWD` (VARCHAR2) – Private Key Password for the SFTP Server.

## Synonyms
- opera (weight 4.789999999999991)