# OPERA.MAIL_PARAMETERS

## Columns
- `QUERY_ID` (NUMBER) **NOT NULL** – Links to query to which the parameters belong to
- `PARAM_VALUE` (NUMBER) – Parameter Value
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MAIL_PARAMETERS.QUERY_ID **constraint** OPERA.MAIL_QUERY.QUERY_ID (confidence 0.9)