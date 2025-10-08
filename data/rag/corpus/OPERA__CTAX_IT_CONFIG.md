# OPERA.CTAX_IT_CONFIG

## Columns
- `ID` (NUMBER) **NOT NULL** – Unique Row Identifier.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `TYPE` (VARCHAR2) **NOT NULL** – Type of calculation.
- `DESCRIPTION` (VARCHAR2) – Description.
- `CODE` (VARCHAR2) – Code of the EXEMPTION or THRESHOLD.
- `PERC_DISCOUNT` (NUMBER) – Percentage of the EXEMPTION (or THRESHOLD) in terms of discount of the tax (100=full exemption).
- `EXEMPTION_AGE` (NUMBER) – Exemption age.
- `REJECT_YN` (VARCHAR2) – If set to 'Y' the EXEMPTION code acts for the postings rejected by the customer.
- `DISPLAY` (VARCHAR2) – Display Text.
- `CHAIN_CODE` (VARCHAR2) – Chain Code.
- `VALUE` (VARCHAR2) – Value of the setting or value of the EXEMPTION (or THRESHOLD) in terms of value to be added to the tax.

## Synonyms
- opera (weight 4.789999999999991)