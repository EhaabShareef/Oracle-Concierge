# OPERA.FORM_TRANSLATION_OLD_BACKUP

> Translation Table to Hold Block Items of a Form

## Columns
- `CANVAS_NAME` (VARCHAR2) – Canvas where the item is displayed
- `ITEM_NAME` (VARCHAR2) **NOT NULL** – Internal name of the Item
- `ITEM_VALUE` (VARCHAR2) – Label (title) of the Item
- `VERSION` (VARCHAR2) – Build / Revision of when the item was extracted
- `DATATYPE` (VARCHAR2) – Type of Data (Varchar2, Number, Date)
- `SUBCLASS_GROUP` (VARCHAR2) – Parent Item  Information
- `PROMPT` (VARCHAR2) – Text items with prompts
- `DISPLAYED_YN` (VARCHAR2) – If item is displayed or not (Y, N)
- `TOOLTIP` (VARCHAR2) – Bubble Help (if applicable)  for the Item
- `ACCESS_KEY` (VARCHAR2) – Internal
- `ITEM_LENGTH` (NUMBER) – Length of the Item
- `CREATE_DATE` (DATE) **NOT NULL** – Date the Item was created
- `CREATED_BY` (VARCHAR2) **NOT NULL** – User Name of who created the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `UPDATED_BY` (VARCHAR2) – User Name who updated the record last
- `ITEMTYPE` (VARCHAR2) **NOT NULL** – Type of item to be displayed (Radio Button, Text Item, etc...)
- `HEIGHT` (NUMBER) – Height of the Item
- `WIDTH` (NUMBER) – Width of the Item
- `COMMENTS` (VARCHAR2) – Comments written by the user who changed the record
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Name of the Form
- `BLOCK_NAME` (VARCHAR2) **NOT NULL** – Block which the Item Exists

## Synonyms
- opera (weight 4.789999999999991)