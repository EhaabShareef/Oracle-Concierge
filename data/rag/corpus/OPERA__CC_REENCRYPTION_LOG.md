# OPERA.CC_REENCRYPTION_LOG

## Columns
- `JOB_HANDLE_ID` (VARCHAR2) **NOT NULL** – Job ID.
- `ENCRYPT_START` (DATE) **NOT NULL** – Date/Time the encryption process started.
- `ENCRYPT_ID` (VARCHAR2) **NOT NULL** – Encryption ID that is in use when the process started.
- `ENCRYPT_STATUS` (VARCHAR2) **NOT NULL** – Re-encryption process status flag: [R]unning, [C]ompleted, [E]rror encountered
- `ENCRYPT_COMMENTS` (VARCHAR2) – Comments.
- `TOTAL_TO_BE_ENCRYPTED` (NUMBER) – Total number of records to be re-encrypted.
- `ENCRYPTED_CNT` (NUMBER) – Number of records already re-encrypted.
- `ENCRYPT_END` (DATE) – Date/Time the re-encryption process ended.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CC_REENCRYPTION_LOG.ENCRYPT_ID **constraint** OPERA.ENCRYPTION_TYPES.ID (confidence 0.9)