# OPERA.TRX$_CODE_ARRANGEMENT

## Columns
- `RESORT` (VARCHAR2) – The property that the record belongs to.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `ARRANGEMENT_CODE` (VARCHAR2) **NOT NULL** – Arrangement Code.
- `TYPE` (VARCHAR2) **NOT NULL** – Define type for Transaction Arrangement.
- `ARRANGEMENT_DESC` (VARCHAR2) – Description.
- `ELIGIBLE_YN` (VARCHAR2) – Specifies the Eligibility to calculate membership points.
- `EXPORT_BUCKET_TYPE` (VARCHAR2) – The export bucket type to which this arrangement code belongs to.
- `COMP_YN` (VARCHAR2) – Indicates this record is a comp routing code.
- `INHERIT_AUTH_RATECODE_YN` (VARCHAR2) – Inherit the authorizer rate code onto the reservation.
- `ROUTING_PERCENT` (NUMBER) – Contains percentage to route for a routing code. This value will be auto populated to the routing instruction.
- `ROUTING_AMOUNT` (NUMBER) – Contains amount to route for a routing code. This value will be auto populated to the routing instruction.
- `ROUTING_COVERS` (NUMBER) – Contains covers to route for a routing code. This value will be auto populated to the routing instruction.
- `DAY1` (VARCHAR2) – Day the routing applies (Sunday)
- `DAY2` (VARCHAR2) – Day the routing applies (Monday)
- `DAY3` (VARCHAR2) – Day the routing applies (Tuesday)
- `DAY4` (VARCHAR2) – Day the routing applies (Wednesday)
- `DAY5` (VARCHAR2) – Day the routing applies (Thursday)
- `DAY6` (VARCHAR2) – Day the routing applies (Friday)
- `DAY7` (VARCHAR2) – Day the routing applies (Saturday)
- `DAILY_YN` (VARCHAR2) – Indicates if separate instructions will be created for each day.
- `ARR_TAX_TYPE_CODE` (VARCHAR2) – Tax Type code used for certain country requirements.
- `REVENUE_YN` (VARCHAR2) – Indicates if arrangement code is of a revenue type. Used for country requirements.
- `INACTIVE_DATE` (DATE) – Date the arrangement code becomes inactive.
- `BUCKET_VALUE` (VARCHAR2) – Stores the default value for the arrangement code for revenue buckets in order to group transaction codes.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `ARRANGEMENT_ID` (NUMBER) **NOT NULL** – Arrangement Id this is to identify internally.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX$_CODE_ARRANGEMENT.RESORT **constraint** OPERA.EXPORT_BUCKET_TYPES.RESORT (confidence 0.9)
- OPERA.TRX$_CODE_ARRANGEMENT.EXPORT_BUCKET_TYPE **constraint** OPERA.EXPORT_BUCKET_TYPES.EXPORT_BUCKET_TYPE (confidence 0.9)
- OPERA.TRX_ROUTING_INSTRUCTIONS.BILLING_INSTRN_CODE **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)
- OPERA.AUTHORIZER$_LIMITS_DETAILS.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)
- OPERA.TRX_CODE_ARRANGEMENT_DETAILS.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)
- OPERA.FIN_TRX_TRANSLATION.ARRANGEMENT_ID **constraint** OPERA.TRX$_CODE_ARRANGEMENT.ARRANGEMENT_ID (confidence 0.9)