# OPERA.TRX_ROUTING_INSTRUCTIONS

## Columns
- `ROUTING_TYPE` (VARCHAR2) – To specify whether it is a package routing or not
- `ROUTING_INSTRUCTIONS_ID` (NUMBER) **NOT NULL** – Number to identify the entry.
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name Id.
- `TC_GROUP` (VARCHAR2) – Group.
- `TC_SUBGROUP` (VARCHAR2) – SubGroup.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `TRX_CODE` (VARCHAR2) – Transaction Code.
- `BILLING_INSTRN_CODE` (NUMBER) – Billing Instruction Code.
- `END_DATE` (DATE) – The day this record ceases to be valid for use by the system.
- `ADD_TRX_YN` (VARCHAR2) – Not used.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `AUTHORIZER_ID` (NUMBER) – Internal app_user_id from application$_user.
- `REQUESTED_BY` (VARCHAR2) – Person that made the request for comp.
- `ACCOUNT_CODE` (VARCHAR2) – Internal account code from AR$_ACCOUNT table. Used for auto check out of comp windows only.
- `CREDIT_LIMIT` (NUMBER) – Allowable credit amount for this routing instruction. Null value means no limit, 0 equals zero.
- `LIMIT_USED` (NUMBER) – Amount of credit used for this routing instruction
- `COMMENTS` (VARCHAR2) – Comments entered by person that has requested for comp
- `DECLINED_YN` (VARCHAR2) – Used to decline comp routing requests
- `DECLINED_BY` (NUMBER) – User ID of user that declined comp routing request
- `COMP_VOUCHER_NO` (VARCHAR2) – Manually entered voucher number for comp routing
- `COMP_COVERS` (NUMBER) – No. of covers for this routing instruction.
- `COMP_TYPE_CODE` (VARCHAR2) – Comp type code used to identify the status of the player.
- `ROUTING_PERCENT` (NUMBER) – The routing limit percentage allowed for this routing instruction.
- `ROUTING_LIMIT_TYPE` (VARCHAR2) – Identifies whether this routing instruction has a limit amount or limit percent.
- `MEMBERSHIP_ID` (NUMBER) – PTS membership number associated with this routing instruction.
- `DAY1` (VARCHAR2) – Day the routing applies (Sunday)
- `DAY2` (VARCHAR2) – Day the routing applies (Monday)
- `DAY3` (VARCHAR2) – Day the routing applies (Tuesday)
- `DAY4` (VARCHAR2) – Day the routing applies (Wednesday)
- `DAY5` (VARCHAR2) – Day the routing applies (Thursday)
- `DAY6` (VARCHAR2) – Day the routing applies (Friday)
- `DAY7` (VARCHAR2) – Day the routing applies (Saturday)
- `DAY_STRING` (VARCHAR2) – Concatenated string of all the days. This is also used part of the unique key.
- `DAILY_YN` (VARCHAR2) – Indicates if separate instructions will be created for each day.
- `ROUTING_LINK_ID` (NUMBER) – Value used to group routing instructions. Taken from Sequence ROUTING_LINK_ID_SEQ.
- `COMP_PRE_APPROVAL_REQUIRED_YN` (VARCHAR2) – Indicates whether the comp pre approval is required or not.
- `COMP_PRE_APPROVAL_AMT` (NUMBER) – Amount for which the comp pre approval is sought.
- `COMP_PRE_APPROVAL_DATE` (DATE) – Approval Date from PTS system.
- `COMP_PRE_APPROVAL_CODE` (VARCHAR2) – Approval Code from PTS system.
- `BASED_ON_RATE` (VARCHAR2) – Rate Code that is the source for this routing instruction.
- `BEGIN_DATE` (DATE) – The day this instruction  becomes effecive for the guest.
- `TO_RESV_NAME_ID` (NUMBER) – The reservation to which the charge is routed.
- `BILL_TO_NAME_ID` (NUMBER) – Name Id to which it should be routed.
- `FOLIO_VIEW` (NUMBER) – Folio Window. If this is specified, it is folio instruction, else it is a routing instruction.
- `ADDRESS_ID` (NUMBER) – Id used to print the address on the folio. If we have folio instructions, this address would be taken to be printed in the folio.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX_ROUTING_INSTRUCTIONS.RESORT **constraint** OPERA.TC$_GROUPS.RESORT (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_GROUP **constraint** OPERA.TC$_GROUPS.TC_GROUP (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.RESORT **constraint** OPERA.TC$_SUBGROUPS.RESORT (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_SUBGROUP **constraint** OPERA.TC$_SUBGROUPS.TC_SUBGROUP (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.BILL_TO_NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.BILLING_INSTRN_CODE **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.TC_GROUP **constraint** OPERA.TC$_SUBGROUPS.TC_GROUP (confidence 0.9)