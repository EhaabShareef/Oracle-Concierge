# OPERA.DATABASES

## Columns
- `DATABASE_ID` (VARCHAR2) **NOT NULL** – Unique Database Id from sequence
- `DATABASE_NAME` (VARCHAR2) – Database Name. Used for Display and searching
- `DATABASE_TYPE` (VARCHAR2) – Indicates the type of the database (V6, V7, Opera)
- `INTERFACE_TYPE` (VARCHAR2) – Type of Interface to use for distribution
- `DB_CONNECT_STRING` (VARCHAR2) – Connection String for ORACLE systems
- `PMS_INSTALLED_YN` (VARCHAR2) – Indicates PMS is installed in this database
- `SC_INSTALLED_YN` (VARCHAR2) – Indicates SC is installed in this database
- `CRS_INSTALLED_YN` (VARCHAR2) – Indicates CRS is installed in this database
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `SFA_INSTALLED_YN` (VARCHAR2)
- `PMS_TYPE` (VARCHAR2)
- `APPSERVERNAME` (VARCHAR2) – Application server name.
- `JNDINAME` (VARCHAR2) – JNDI Name.
- `OPERAUSERNAME` (VARCHAR2) – Opera user name.
- `OPERAUSERPASSWORD` (VARCHAR2) – Opera user password.
- `OPERAAPPLICATION` (VARCHAR2) – Application we will log into. ORS,PMS etc.
- `OPERACRO` (VARCHAR2) – Default CRO name for ORS.
- `OPERASECURITYWS` (VARCHAR2) – Not yet used.
- `EMAIL_SUBJECT` (VARCHAR2) – The administrator's email subject line.
- `EMAIL_TEXT` (VARCHAR2) – The administrator's email text.
- `EMAIL_FREQUENCY` (NUMBER) – The frequency of retries sending the email.
- `INTEGRATION_MW_SCHEMA_MAP` (VARCHAR2) – Identifies to partition the applications for this OPERA schema on the middleware server, for example: PRODUCTION.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.
- `OPERAEXTSYSTEM` (VARCHAR2) – Interface Id.
- `OPERASECURITYTOKEN` (VARCHAR2) – Not yet used.
- `OPERALANGUAGE` (VARCHAR2) – Language code for login.
- `EMAIL_ADDRESS` (VARCHAR2) – The administrator's email address.
- `INTEGRATION_MW_BASE_URL` (VARCHAR2) – Protocol, URL address and port of the integration middleware server to route the outgoing real time requests through, for example: http://appserver.domain.com:9004

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.DATABASE_RESORTS.DATABASE_ID **constraint** OPERA.DATABASES.DATABASE_ID (confidence 0.9)
- OPERA.NAME_SUBSCRIPTIONS.DATABASE_ID **constraint** OPERA.DATABASES.DATABASE_ID (confidence 0.9)