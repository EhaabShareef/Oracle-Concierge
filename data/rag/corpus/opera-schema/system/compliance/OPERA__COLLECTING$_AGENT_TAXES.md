# OPERA.COLLECTING$_AGENT_TAXES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to
- `TAX_CODE_SEQ` (NUMBER) **NOT NULL** – Primary Key Sequence
- `PERCENTAGE` (NUMBER) – Calculation Percentage
- `TAX_VOID` (NUMBER) – Indicates what other tax cannot be combined with this tax
- `TRX_CODE` (VARCHAR2) – Transaction Code
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The user that modified the record.
- `COLLECTION_BILLING_INSTRN_CODE` (NUMBER) – Billing instruction code (Routing Code) to apply Collecting agent taxes on.
- `COLLECTION_TRX_CODE` (VARCHAR2) – Transaction code to apply Collecting agent taxes on.
- `TAX_TYPE` (VARCHAR2) – Tax Type for which this tax is applicable.
- `GUID` (RAW) – Unique Row Identifier.
- `TRIGGER_AMOUNT` (NUMBER) – Net amount (gross minus taxes) that the folio has to reach to apply the tax

## Synonyms
- opera (weight 4.789999999999991)