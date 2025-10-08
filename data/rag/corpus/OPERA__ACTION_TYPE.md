# OPERA.ACTION_TYPE

## Columns
- `MODULE` (VARCHAR2) **NOT NULL** – This is the name of the module which the data has changed. This is a part of primary key.Some of the modules are RATE, PROFILE, GROUPS, RESERVATIONS, etc.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – This is the Action type of the module changed. This is a part of primary key.
- `USER_LOG_PRESENTATION` (VARCHAR2) **NOT NULL** – This is a SID data ALLOWABLE VALUES - A and E.
- `DE_IMPACT_WHEN_YN` (VARCHAR2) – To display a message on the form based on the values Y/N.
- `INHERIT_DE_FROM_MODULE` (VARCHAR2) – Should Inherit Data element From Module ? Y/N
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ACTION_TYPE_DTLS.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_DTLS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_SUBSCRIPTION.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)
- OPERA.ACTION_TYPE_MAND_WHERE.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.ACTION_TYPE_MAND_WHERE.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)
- OPERA.OCRM_CAMPAIGNS.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.OCRM_CAMPAIGNS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)