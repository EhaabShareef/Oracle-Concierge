# OPERA.PROTECTED_OBJECTS

## Columns
- `TEMPLATE_CODE` (VARCHAR2) **NOT NULL** – Code for each type of template.
- `OBJECT_CODE` (VARCHAR2) **NOT NULL** – Code for each type of available objects, for example: Address, Communication.
- `ACTION_LIST` (VARCHAR2) – List of actions permitted: [N]ew, [E]dit, [D]elete, stored as a comma separated list.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)