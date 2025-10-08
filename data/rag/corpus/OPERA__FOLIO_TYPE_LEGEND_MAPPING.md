# OPERA.FOLIO_TYPE_LEGEND_MAPPING

> This table stores the folio type legend mapping values.

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The Chain code of the chain for which this record belongs to.
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `FOLIO_TYPE` (VARCHAR2) **NOT NULL** – Name for the folio type.
- `FOLIO_TYPE_DESCRIPTION` (VARCHAR2) – Description of the folio type.
- `FOLIO_LEGEND_CODE` (VARCHAR2) **NOT NULL** – Name of the folio legend.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)