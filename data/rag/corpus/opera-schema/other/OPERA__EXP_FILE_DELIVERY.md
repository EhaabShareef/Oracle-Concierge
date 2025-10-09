# OPERA.EXP_FILE_DELIVERY

> Delivery configuration of export files. Originally designed for OXI to use.

## Columns
- `COMM_TYPE` (VARCHAR2) **NOT NULL** – Communication type: FTP, HTTP or FILE_SYSTEM.
- `HOST_URL` (VARCHAR2) – Host address for FTP or URL for HTTP.
- `USER_ID` (VARCHAR2) – User id to authenticate while connecting through FTP or HTTP.
- `PASSWORD` (VARCHAR2) – Password to authenticate while connecting through FTP or HTTP.
- `DIRECTORY` (VARCHAR2) – Directory to which the file is delivered while using FTP or FILE_SYSTEM.
- `SAFE_CREATE_YN` (VARCHAR2) **NOT NULL** – Whether to create a temporary file and move it to actual file once entire data is written to the file (to prevent consumers from reading incomplete files).
- `TEMP_DIRECTORY` (VARCHAR2) – In safe create mode, original directory where the file should be created.
- `FTP_PASSIVE_YN` (VARCHAR2) **NOT NULL** – Whether to establish passive connection to FTP server.
- `ASCII_TRANSFER_YN` (VARCHAR2) **NOT NULL** – Whether to transfer the file in ascii or binary mode.
- `COMPRESS_YN` (VARCHAR2) **NOT NULL** – Whether to compress the file before delivery.
- `SOAP_YN` (VARCHAR2) **NOT NULL** – Whether to deliver the file using SOAP protocol.
- `SOAP_VERSION` (VARCHAR2) – Version of SOAP protocol to use.
- `SOAP_ACTION` (VARCHAR2) – For SOAP version 1.1, value of SOAPAction to be passed.
- `RETRY_COUNT` (NUMBER) **NOT NULL** – Number of delivery attempts to be made each day, in case of failures.
- `HX_VERSION_NO` (VARCHAR2) – IHG Specific, field used to build the name of the FTP file.
- `HX_SYSTEM_TYPE` (VARCHAR2) – IHG Specific, field used to build the name of the FTP file.
- `DELIVERY_STATUS` (VARCHAR2) – Status of the last delivery.
- `INSERT_DATE` (DATE) **NOT NULL** – Date and time when this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – Application user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date and time when this record was updated.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Application user who updated this record.
- `VALID_YN` (VARCHAR2) – Indicates if the authentication information in this record is valid.
- `VALID_UPDATE_DATE` (DATE) – Date and time when the value of valid_yn was changed.
- `SFTP_PRIVATE_KEY` (BLOB) – Private key for SFTP transfers using public/private keys.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `DELIVERY_TIME` (DATE) – Time of day at which the file will be attempted to deliver, if desired.
- `HX_EXPORT_YN` (VARCHAR2) **NOT NULL** – Whether this export is for IHG (HOLIDEX).
- `RETRY_INTERVAL_SEC` (NUMBER) – Number of seconds to wait between delivery attempts in case of failures.
- `EXP_FILE_ID` (NUMBER) **NOT NULL** – Id of the exp_file_hdr record to which this delivery configuration record belong to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXP_FILE_DELIVERY.EXP_FILE_ID **constraint** OPERA.EXP_FILE_HDR.EXP_FILE_ID (confidence 0.9)