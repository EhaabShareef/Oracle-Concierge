# OPERA.AUTHORIZER$_LIMITS_HEADER

## Columns
- `AUTH_HEADER_ID` (NUMBER) **NOT NULL** – Unique ID for this authorizer and routing instruction. ID is taken from sequence authorizer_limits_header_seqno
- `RESORT` (VARCHAR2) **NOT NULL** – Property record belongs to
- `AUTHORIZER_ID` (NUMBER) **NOT NULL** – Internal app_user_id from application$_user.
- `CREDIT_LIMIT` (NUMBER) – Credit limit for this routing instruction
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `OCCURRENCE_LIMIT` (NUMBER) – Amount limit an authorizer can comp for each routing occurrence

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AUTHORIZER$_LIMITS_DETAILS.RESORT **constraint** OPERA.AUTHORIZER$_LIMITS_HEADER.RESORT (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.AUTH_HEADER_ID **constraint** OPERA.AUTHORIZER$_LIMITS_HEADER.AUTH_HEADER_ID (confidence 0.9)