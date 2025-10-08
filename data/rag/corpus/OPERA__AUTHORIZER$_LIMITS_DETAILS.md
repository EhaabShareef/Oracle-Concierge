# OPERA.AUTHORIZER$_LIMITS_DETAILS

## Columns
- `AUTH_DETAIL_ID` (NUMBER) **NOT NULL** – Unique ID from authorizer_limits_detail_seqno sequence
- `RESORT` (VARCHAR2) **NOT NULL** – Property record belongs to
- `AUTHORIZER_ID` (NUMBER) **NOT NULL** – Internal app_user_id from application$_user.
- `AUTH_HEADER_ID` (NUMBER) **NOT NULL** – Link from Authorizer_limits_header table.
- `TRX_CODE` (VARCHAR2) – Transaction code from trx$_codes table
- `ARRANGEMENT_ID` (NUMBER) – Arrangement_id from trx$_code_arrangement table.
- `ARRANGEMENT_CODE` (VARCHAR2) – Arrangement_code from trx$_code_arrangement table.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `AUTH_GROUP_CODE` (VARCHAR2) – Authorizer Group Code from authorizer$_groups table.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.AUTHORIZER$_LIMITS_DETAILS.RESORT **constraint** OPERA.AUTHORIZER$_LIMITS_HEADER.RESORT (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.AUTH_HEADER_ID **constraint** OPERA.AUTHORIZER$_LIMITS_HEADER.AUTH_HEADER_ID (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)