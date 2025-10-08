# OPERA.PROTECTED_OBJECTS_SID

## Columns
- `NAME_TYPE` (VARCHAR2) **NOT NULL** – Profile type for template. For example In[D]ividual, [COMPANY] , [TRAVEL_AGENT], [S]ource and [G]roup.
- `OBJECT_CODE` (VARCHAR2) **NOT NULL** – Code for each type of available objects, for example: Address, Communication.
- `DISPLAY_NAME` (VARCHAR2) **NOT NULL** – Display name for the object. Defined by SID data.
- `ACTION_LIST` (VARCHAR2) – List of actions permitted: [N]ew, [E]dit, [D]elete, stored as a comma separated list.

## Synonyms
- opera (weight 4.789999999999991)