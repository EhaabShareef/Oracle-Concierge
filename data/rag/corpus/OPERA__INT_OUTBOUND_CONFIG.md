# OPERA.INT_OUTBOUND_CONFIG

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `OUTBOUND_CODE` (VARCHAR2) **NOT NULL** – Outbound code for identifying the target system.
- `OUTBOUND_DESC` (VARCHAR2) – Description of target system.
- `OUTBOUND_TYPE` (VARCHAR2) **NOT NULL** – Outbound Type.
- `PING_URL` (VARCHAR2) – Ping URL of the external system.
- `AUTH_TYPE` (VARCHAR2) **NOT NULL** – External System Authentication type.
- `OAUTH_AUTH_URL` (VARCHAR2) – Authorization URL for 3-legged OAuth.
- `OAUTH_TOKEN_URL` (VARCHAR2) – External system OAuth token URL.
- `APPLICATION_KEY` (VARCHAR2) – OPERA Identifier for external system.
- `PROTOCOL` (VARCHAR2) – Protocol to communicate with External system.
- `AUTH_ID` (VARCHAR2) – Service authorization ID.
- `AUTH_KEY` (VARCHAR2) – Service authorization key.
- `GRANT_TYPE` (VARCHAR2) – OAuth Grant type.
- `CLIENT_ID` (VARCHAR2) – Client ID for OAuth auth type.
- `CLIENT_KEY` (VARCHAR2) – Client Key for OAuth auth type.
- `ACTIVE_YN` (VARCHAR2) – Indicates if record is active or not.
- `INSERT_DATE` (DATE) **NOT NULL** – The user who created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `SCOPE` (VARCHAR2) – Scope for OAuth auth type.
- `ENABLE_CONVERSIONS_YN` (VARCHAR2) – Indicates if the interface setup creation is enabled or not
- `CATEGORY` (VARCHAR2) – Contains value based on outbound_type.Category values can be GAMING, ADDRVALIDATION, CRM etc
- `PUBLIC_CA_CERT_YN` (VARCHAR2) – Indicates if the external system certificate is public ca trusted or not
- `CUSTOM_FIELDS_YN` (VARCHAR2) – Indicates if the outbound configuration has any custom values defined or not
- `LAST_VALIDATED_DATE` (DATE) – Last Validation Date for the Outbound Configuration.
- `PRIVATE_KEY` (BLOB) – Private Key field used in SFTP Configuration.
- `PUBLIC_KEY` (BLOB) – Public Key field used in SFTP Configuration.
- `ENABLE_EXT_SYS_YN` (VARCHAR2) – Indicates if the external system and external database creation is enabled or not

## Synonyms
- opera (weight 4.789999999999991)