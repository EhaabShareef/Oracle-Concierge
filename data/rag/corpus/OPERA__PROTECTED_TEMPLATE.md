# OPERA.PROTECTED_TEMPLATE

## Columns
- `TEMPLATE_GROUP_CODE` (VARCHAR2) – User defined template code.
- `PROTECTED_FOR` (VARCHAR2) – Indicates for which system the protection applies, i.e. : CENTRAL, MARSHA, etc.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `NAME_TYPE` (VARCHAR2) – Profile type for template. For example In[D]ividual, [COMPANY] , [TRAVEL_AGENT], [S]ource and [G]roup.
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – Internal Code for each type of template.

## Synonyms
- opera (weight 4.789999999999991)