# OPERA.FISCAL_FOLIO_PARAM_TMPL_DTL

## Columns
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – The Fiscal Folio Parameter Template Header Code.
- `PARAM_CODE` (VARCHAR2) **NOT NULL** – The Fiscal Folio Parameter Template Detail Code.
- `DESCRIPTION` (VARCHAR2) – Detailed Description of the Fiscal Folio Parameter Template Detail.
- `VALUE` (VARCHAR2) – The Fiscal Folio Parameter Template Detail Value.
- `CAN_DELETE_YN` (VARCHAR2) – Can this record be deleted ?
- `ORDER_BY` (NUMBER) – Display Sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The date this record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date this record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified this record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.FISCAL_FOLIO_PARAM_TMPL_DTL.TEMPLATE_CODE **constraint** OPERA.FISCAL_FOLIO_PARAM_TMPL_HDR.TEMPLATE_CODE (confidence 0.9)