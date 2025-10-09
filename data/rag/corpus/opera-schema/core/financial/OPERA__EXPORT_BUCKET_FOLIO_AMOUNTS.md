# OPERA.EXPORT_BUCKET_FOLIO_AMOUNTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this records belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Reservation Name ID
- `EXPORT_BUCKET_TYPE` (VARCHAR2) **NOT NULL** – User defined Export Bucket type.
- `EXPORT_BUCKET_CODE` (VARCHAR2) **NOT NULL** – Revenue Bucket Code defined for the above Revenue Bucket Type
- `EXPORT_BUCKET_ID` (NUMBER) – Internal ID for the Revenue Bucket Code
- `AMOUNT` (NUMBER) – Total Revenue Amount for this Revenue Bucket Code for the Reservation
- `FOLIO_VIEW` (NUMBER) – Indicates which folio window the posting belongs to. 

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EXPORT_BUCKET_FOLIO_AMOUNTS.RESORT **constraint** OPERA.EXPORT_BUCKET_TYPES.RESORT (confidence 0.9)
- OPERA.EXPORT_BUCKET_FOLIO_AMOUNTS.EXPORT_BUCKET_TYPE **constraint** OPERA.EXPORT_BUCKET_TYPES.EXPORT_BUCKET_TYPE (confidence 0.9)