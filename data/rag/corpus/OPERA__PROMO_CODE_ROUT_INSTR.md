# OPERA.PROMO_CODE_ROUT_INSTR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that this record belongs to.
- `PROMO_CODE` (VARCHAR2) **NOT NULL** – Short Identifier for a promotion.
- `TRX_CODE` (VARCHAR2) – Transaction code attached for this Profile as a part of Billing Instructions.
- `ARRANGEMENT_ID` (NUMBER) – Arrangement ID attached to this Profile.
- `CREDIT_LIMIT` (NUMBER) – Allowable credit amount for this routing instruction. Null value means no limit, 0 equals zero.
- `ROUTING_PERCENT` (NUMBER) – The routing limit percentage allowed for this routing instruction.
- `COMMENTS` (VARCHAR2) – Comments entered by person that has requested for comp.
- `MEMBERSHIP_ID` (NUMBER) – PTS membership number associated with this routing instruction.
- `AUTHORIZER_ID` (NUMBER) – Employee Application User ID who will act as the host for this guest.
- `FOLIO_VIEW` (NUMBER) – Specifies which Comp Window gets the routing instruction.
- `AUTO_POPULATE_ROUTING_YN` (VARCHAR2) – Activates auto population of routing instructions
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (TIMESTAMP(6)) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (TIMESTAMP(6)) – The date the record was modified.
- `DAY1` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `DAY2` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `DAY3` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `DAY4` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `ROUTING_COVERS` (NUMBER)
- `DAILY_YN` (VARCHAR2) – Indicates if separate instructions will be created for each day.
- `COMP_PRE_APPROVAL_REQUIRED_YN` (VARCHAR2) – Indicates whether the comp pre approval is required or not.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `DAY6` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `DAY7` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.
- `PROMPT_FOR_AUTHORIZER_YN` (VARCHAR2) – Indicates if the user should be prompted for an Authorizer.
- `DAY5` (VARCHAR2) – Day of the week of the routing instruction. Value Y indicates that the instruction is valid on the day of the week.

## Synonyms
- opera (weight 4.789999999999991)