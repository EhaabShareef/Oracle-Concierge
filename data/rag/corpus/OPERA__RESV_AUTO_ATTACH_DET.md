# OPERA.RESV_AUTO_ATTACH_DET

## Columns
- `ATTACH_ID` (NUMBER) **NOT NULL** – Internally generated id.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code for which rule is applicable. Link to table Resv_auto_attach_rules.
- `RULE_CODE` (VARCHAR2) **NOT NULL** – Code for the rule. Link to table Resv_auto_attach_rules.
- `PREFERENCE_TYPE` (VARCHAR2) – This column will be populated when Resv_auto_attach_rules.type field value is PREFERENCE.
- `ITEM_ID` (NUMBER) – This column will be populated when in Resv_auto_attach_rules.type field value is ITEM.
- `PRODUCT` (VARCHAR2) – This column will be populated when Resv_auto_attach_rules.type field value is PRODUCT.
- `INSERT_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `UPDATE_DATE` (DATE) **NOT NULL**
- `TRACE_DEPT_ID` (VARCHAR2) – Internal Trace ID.
- `TRACE_TEXT` (VARCHAR2) – Text of Trace.
- `PROMO_CODE` (VARCHAR2) – This column will be populated when Resv_auto_attach_rules.type field value is PROMOTIONS.
- `PREFERENCE` (VARCHAR2) – This column will be populated when Resv_auto_attach_rules.type field value is PREFERENCE.
- `DISCOUNT_REASON_CODE` (VARCHAR2) – Discount Reason Code to be auto-attached to the Reservation.  This column will be populated when Resv_auto_attach_rules.type field value is DISCOUNT.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESV_AUTO_ATTACH_DET.RESORT **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RESORT (confidence 0.9)
- OPERA.RESV_AUTO_ATTACH_DET.RULE_CODE **constraint** OPERA.RESV_AUTO_ATTACH_RULES.RULE_CODE (confidence 0.9)