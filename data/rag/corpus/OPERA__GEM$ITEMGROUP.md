# OPERA.GEM$ITEMGROUP

## Columns
- `NAME` (VARCHAR2) – Group Name
- `INSERT_DATE` (DATE) – The date the record was created
- `ITEMGROUP_ID` (NUMBER) **NOT NULL** – Item Group ID
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `HOURLY_YN` (VARCHAR2) – Specifies if the revenue calculation is on a hourly basis.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `INSERT_USER` (NUMBER) – The user that created the record
- `TEMPLATE_YN` (VARCHAR2) – Indicates if the item group is a template.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$ITEMG_TRANSLATION.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_DETAILS.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)
- OPERA.GEM$ITEMGROUP_RATES.ITEMGROUP_ID **constraint** OPERA.GEM$ITEMGROUP.ITEMGROUP_ID (confidence 0.9)