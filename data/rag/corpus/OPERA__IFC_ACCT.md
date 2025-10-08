# OPERA.IFC_ACCT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `SELECTOR` (VARCHAR2) – Payment method number.
- `ACCT` (VARCHAR2) – PM account.
- `ID` (NUMBER) – Internal ID to reference the records.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `DBF_LOGO` (VARCHAR2) – Database name.
- `FLAG` (VARCHAR2) – Auto Balance.
- `TEXT` (VARCHAR2) – Description.
- `SALES_OUTLET` (VARCHAR2) – The Sales outlet for POS systems to define same payment methods but different posting masters based on sales outlet.

## Synonyms
- opera (weight 4.789999999999991)