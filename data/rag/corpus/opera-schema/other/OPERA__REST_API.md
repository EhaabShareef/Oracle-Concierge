# OPERA.REST_API

> This table stores master data in reference to OPERA Cloud rest APIs

## Columns
- `MODULE` (VARCHAR2) **NOT NULL** – REST module name. Example RSV, RSVCFG.
- `OPERATION_ID` (VARCHAR2) **NOT NULL** – REST API OPERATION ID - Unique in a module.
- `OPERA_RELEASE` (VARCHAR2) **NOT NULL** – OPERA Cloud release number of the REST API.
- `PATH` (VARCHAR2) **NOT NULL** – Resource path of the OPERA Cloud REST API
- `HTTP_METHOD` (VARCHAR2) **NOT NULL** – HTTP method of the OPERA Cloud REST API
- `DEPRECATED_YN` (VARCHAR2) – Indicate if the operation is deprecated in the release.
- `INTERNAL_YN` (VARCHAR2) – Indicate if only to be used by OPERA UI.
- `RESTRICTED_YN` (VARCHAR2) – It is keeping for future purpose.
- `SUMMARY` (VARCHAR2) **NOT NULL** – Swagger operation summary of the REST api
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description about the REST API.
- `TAG` (VARCHAR2) **NOT NULL** – Indicate REST API grouping.
- `TIER` (VARCHAR2) – Indicate REST API tier.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `DISABLED` (VARCHAR2) – Indicates whether the API is disabled or not
- `API_VERSION` (VARCHAR2) **NOT NULL** – REST API version. Example V0,V1. V0 means early release, V1 means published.
- `OP_CODE` (VARCHAR2) **NOT NULL** – REST API operation code, combination of three primary key,OPERATION_ID|MODULE|API_VERSION.

## Synonyms
- opera (weight 4.789999999999991)