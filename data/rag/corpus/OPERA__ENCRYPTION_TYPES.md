# OPERA.ENCRYPTION_TYPES

## Columns
- `ID` (VARCHAR2) **NOT NULL** – Unique ID of the row, populated as GUID except for SID data, default value sys_guid()
- `PURPOSE` (VARCHAR2) **NOT NULL** – Purpose: HASH or ENCRYPT.
- `HASH_TYPE` (NUMBER) – Encryption/hash type.
- `NO_ITERATIONS` (NUMBER) – Number of iterations.
- `DEFAULT_YN` (VARCHAR2) – Default Type ?
- `SID_YN` (VARCHAR2) – Populated by SID script ?
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted ?
- `DB_VERSION` (VARCHAR2) – Minimal DB version to use this type.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `KEY` (VARCHAR2) – Encryption Key.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CC_REENCRYPTION_LOG.ENCRYPT_ID **constraint** OPERA.ENCRYPTION_TYPES.ID (confidence 0.9)