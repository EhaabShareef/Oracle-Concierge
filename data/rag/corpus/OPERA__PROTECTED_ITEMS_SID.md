# OPERA.PROTECTED_ITEMS_SID

## Columns
- `OBJECT_CODE` (VARCHAR2) **NOT NULL** – Code for each type of template.
- `MODULE_NAME` (VARCHAR2) **NOT NULL** – Module name which contains the item.
- `ITEM_NAME` (VARCHAR2) **NOT NULL** – Full Item name: <Block name>.<item name>
- `ITEM_TYPE` (VARCHAR2) – Item Type like: TEXT, BUTTON etc.
- `ACTION_LIST` (VARCHAR2) – List of permitted actions: [N]ew, [E]dit, [D]elete, stored as a comma separated list.

## Synonyms
- opera (weight 4.789999999999991)