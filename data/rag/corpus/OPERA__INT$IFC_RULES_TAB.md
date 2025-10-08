# OPERA.INT$IFC_RULES_TAB

## Columns
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – OXI Hub Interface ID.
- `REGION` (VARCHAR2) **NOT NULL** – Region to which the interface rule applies to.
- `PROFILE_TYPE` (VARCHAR2) **NOT NULL** – Type of profile.
- `DISPLAY_NAME` (VARCHAR2) **NOT NULL** – User friendly name of the data element.
- `ORS_TABLE` (VARCHAR2) **NOT NULL** – Table where data element resides in ORS.
- `ORS_COLUMN` (VARCHAR2) **NOT NULL** – Column where data element resides in ORS.
- `PMS_TABLE` (VARCHAR2) – Table where data element resides in property database.
- `PMS_COLUMN` (VARCHAR2) – Column where data element resides in property database.
- `TO_ORS` (VARCHAR2) **NOT NULL** – Rules to apply for incoming messages into ORS. (ALWAYS/NEVER/WHEN BLANK)
- `TO_PMS` (VARCHAR2) **NOT NULL** – Rules to apply for outgoing messages from ORS. (Y/N)
- `ORS_MANDATORY` (VARCHAR2) – Whether this is a mandatory field in ORS (Y/N).
- `PMS_CASE_SETTING` (VARCHAR2) – PMS's preferred case of value (UPPER/LOWER/INITCAP/null)
- `PMS_MANDATORY` (VARCHAR2) – Whether this is a mandatory field in the property database (Y/N).
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `OPTIONS_TO_ORS` (VARCHAR2) – Available options for TO_ORS column. Any combination of A, N and W
- `REQUIRED_YN` (VARCHAR2) – Whether this rule is mandatory for the interface to function (Y/N).
- `DATA_ELEMENT` (VARCHAR2) – Name of the business event data element associated with this rule.
- `UDF_RULE` (CHAR) **NOT NULL** – Whether this is a UDF rule or not (Y/N).
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Name of the module to which this rule is applicable
- `BROADCAST` (VARCHAR2) **NOT NULL** – Whether to broadcast message to all properties if the value of this element changed in ORS (Y/N).

## Synonyms
- opera (weight 4.789999999999991)