# OPERA.NAME_MATCH_DOMAINS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The chain code for the domain.
- `RESORT` (VARCHAR2) – The property this record belongs to.
- `RULE_CODE` (VARCHAR2) – Code that identify the rule.
- `MAX_MATCHES` (NUMBER) – Maximum number of matches per profile.
- `MERGE_DELAY` (NUMBER) – No of days delay before the actual merge.
- `INACTIVE_DATE` (DATE) – Inactive date of the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who last updated the record.
- `DOMAIN_SCOPE` (VARCHAR2) – Flag to indicate what scope this domain was created for. Global, Chain ownership, ESP,  Myfidelio , ORSCM.

## Synonyms
- opera (weight 4.789999999999991)