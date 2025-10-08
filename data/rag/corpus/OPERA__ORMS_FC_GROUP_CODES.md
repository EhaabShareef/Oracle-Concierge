# OPERA.ORMS_FC_GROUP_CODES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `CODE_TYPE` (VARCHAR2) **NOT NULL** – Type of the code (MC-Market Code, SC-Source Code, CC- Channel Code, RC- Rate Category)
- `GROUP_CODE` (VARCHAR2) **NOT NULL** – User defined group code.
- `GROUP_DESC` (VARCHAR2) **NOT NULL** – User defined group description.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_FC_GROUP_DTLS.RESORT **constraint** OPERA.ORMS_FC_GROUP_CODES.RESORT (confidence 0.9)
- OPERA.ORMS_FC_GROUP_DTLS.CODE_TYPE **constraint** OPERA.ORMS_FC_GROUP_CODES.CODE_TYPE (confidence 0.9)
- OPERA.ORMS_FC_GROUP_DTLS.GROUP_CODE **constraint** OPERA.ORMS_FC_GROUP_CODES.GROUP_CODE (confidence 0.9)