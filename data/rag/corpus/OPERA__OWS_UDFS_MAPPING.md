# OPERA.OWS_UDFS_MAPPING

## Columns
- `UDF_LABEL` (VARCHAR2) **NOT NULL** – UDF Label or tag name.
- `UPDATE_YN` (VARCHAR2) **NOT NULL** – Y -If update for this UDF value is allowed from web services.
- `UDF_TYPE` (VARCHAR2) **NOT NULL** – UDF type - C,N,D.
- `ACTIVE_YN` (VARCHAR2) **NOT NULL** – Indicates whether the record is active or not.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Module Name for which udf is mapped to,R for Reservation, P for Profile.
- `UDF_NAME` (VARCHAR2) **NOT NULL** – Actual column value from reservation or profile which is used for mapping for label.

## Synonyms
- opera (weight 4.789999999999991)