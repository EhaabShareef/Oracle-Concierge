# OPERA.PRODUCT_POSTING_RULES

## Columns
- `POSTING_RULE_ID` (NUMBER) **NOT NULL** – Internal id
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PRODUCT` (VARCHAR2) **NOT NULL** – Package code
- `TC_GROUP` (VARCHAR2) – Transaction code group
- `TC_SUBGROUP` (VARCHAR2) – Transaction code subgroup
- `TRX_CODE` (VARCHAR2) – Transaction code
- `TAX_INCL_YN` (VARCHAR2) – Tax included Y/N
- `R_TYPE` (VARCHAR2) **NOT NULL** – Type of rule (alternate, default, package profit/loss, overage)

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PRODUCT_POSTING_RULES.RESORT **constraint** OPERA.TRX$_CODES.RESORT (confidence 0.9)
- OPERA.PRODUCT_POSTING_RULES.TRX_CODE **constraint** OPERA.TRX$_CODES.TRX_CODE (confidence 0.9)
- OPERA.PRODUCT_POSTING_RULES.RESORT **constraint** OPERA.RESORT_PRODUCTS.RESORT (confidence 0.9)
- OPERA.PRODUCT_POSTING_RULES.PRODUCT **constraint** OPERA.RESORT_PRODUCTS.PRODUCT (confidence 0.9)