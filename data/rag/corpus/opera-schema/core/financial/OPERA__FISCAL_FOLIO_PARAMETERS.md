# OPERA.FISCAL_FOLIO_PARAMETERS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain Code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CODE` (VARCHAR2) **NOT NULL** – The Fiscal Folio Parameter Code.
- `DESCRIPTION` (VARCHAR2) – Detailed Description of the Fiscal Folio Parameter
- `VALUE` (VARCHAR2) – Value of the Fiscal Folio Parameter.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified this record.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `FISCAL_FOLIO_PARAM_ID_NO` (NUMBER) – ID number for this record taken from FISCAL_FOLIO_PARAM_SEQ_NO sequence.
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – Identifies the Fiscal Folio Parameter Template Code.
- `CAN_DELETE_YN` (VARCHAR2) – Is this data required for the application? Can it be deleted?

## Synonyms
- opera (weight 4.789999999999991)