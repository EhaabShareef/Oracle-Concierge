# OPERA.TRX$_CODE_DIVERSIONS

## Columns
- `DIVERSION_ID` (NUMBER) **NOT NULL** – Unique ID generated for the Diversion Instruction.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `DIVERSION_CODE` (VARCHAR2) **NOT NULL** – User configured diversion code.
- `SEQ_NO` (NUMBER) **NOT NULL** – User configured Sequence number.
- `RULE_TYPE` (VARCHAR2) – Type of diversion instruction: [MEMBERSHIP] or [VIP]
- `MEMBERSHIP_TYPE` (VARCHAR2) – Membership type to consider while applying Diversion Instruction.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – Membership level to consider while applying Diversion Instruction.
- `VIP_CODE` (VARCHAR2) – VIP code to consider while applying Diversion Instruction.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `THRESHOLD_TYPE` (VARCHAR2) – Possible values: PROPERTY / RESERVATION. When configured as the PROPERTY type, the rule is applicable to all the guests staying in the property. Thresholds of type RESERVATION need to be attached to a reservation to take effect.
- `THRESHOLD_ENTITY_TYPE` (VARCHAR2) – Indicates the type of the entity of the threshold. Allowable values: THRESHOLD_COUNT, THRESHOLD_QUANTITY, THRESHOLD_MINUTES.
- `THRESHOLD_SCOPE` (VARCHAR2) – Indicates the scope or applicability of the threshold as PER STAY or PER DAY.
- `THRESHOLD_REQUIRED_QTY` (NUMBER) – The quantity required by the rule before the posting can be diverted to a designated Posting Master.
- `THRESHOLD_ALLOWED_QTY` (NUMBER) – The quantity to be diverted to a designated Posting Master.
- `INACTIVE_DATE` (DATE) – Date this record became inactive.
- `DIVERT_TO_ROOM` (VARCHAR2) – Room number to receive all the diverted transactions configured for this instruction.
- `DESCRIPTION` (VARCHAR2) – Description of the Diversion Code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_CODE_DIVERSION_DETAILS.DIVERSION_ID **constraint** OPERA.TRX$_CODE_DIVERSIONS.DIVERSION_ID (confidence 0.9)