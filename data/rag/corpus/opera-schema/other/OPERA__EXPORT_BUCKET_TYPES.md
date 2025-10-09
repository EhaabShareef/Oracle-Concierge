# OPERA.EXPORT_BUCKET_TYPES

## Columns
- `RESORT` (VARCHAR2)
- `EXPORT_BUCKET_TYPE` (VARCHAR2) **NOT NULL**
- `DESCRIPTION` (VARCHAR2)
- `INSERT_USER` (NUMBER)
- `INSERT_DATE` (DATE)
- `UPDATE_USER` (NUMBER)
- `UPDATE_DATE` (DATE)
- `COMP_YN` (VARCHAR2) – Indicates if this export bucket is COMP related.
- `FISCAL_YN` (VARCHAR2) – Indicates if this export bucket is FISCAL related.
- `TRX_CODE_IN_MULTI_BUCKETS_YN` (VARCHAR2) – Indicates that a user can configure the same Transaction Code into Revenue Buckets Codes of the same Revenue Bucket Type.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TRX$_CODE_ARRANGEMENT.RESORT **constraint** OPERA.EXPORT_BUCKET_TYPES.RESORT (confidence 0.9)
- OPERA.TRX$_CODE_ARRANGEMENT.EXPORT_BUCKET_TYPE **constraint** OPERA.EXPORT_BUCKET_TYPES.EXPORT_BUCKET_TYPE (confidence 0.9)
- OPERA.EXPORT_BUCKET_FOLIO_AMOUNTS.RESORT **constraint** OPERA.EXPORT_BUCKET_TYPES.RESORT (confidence 0.9)
- OPERA.EXPORT_BUCKET_FOLIO_AMOUNTS.EXPORT_BUCKET_TYPE **constraint** OPERA.EXPORT_BUCKET_TYPES.EXPORT_BUCKET_TYPE (confidence 0.9)