# OPERA.TRANSLATION_DATA

## Columns
- `OBJECT_TYPE` (VARCHAR2) **NOT NULL** – Type of item to be displayed (Radio Button, Text Item, etc...)
- `BLOCK_NAME` (VARCHAR2) – Block name where the Item exists.
- `OBJECT_NAME` (VARCHAR2) **NOT NULL** – Block and Item Name where the Item exists.
- `LANGUAGE_CODE` (VARCHAR2) **NOT NULL** – Language Code.
- `OBJECT_VALUE` (VARCHAR2) – Item Label (title), Iitem Prompt or the translation message value.
- `DISPLAYED_YN` (VARCHAR2) – Record is displayed if Y.
- `CANVAS_NAME` (VARCHAR2) – Canvas name where the item is displayed (applies to form items).
- `TOOLTIP` (VARCHAR2) – Bubble Help for the Item (applies to form items only).
- `ACCESS_KEY` (VARCHAR2) – Internal value.
- `VERSION` (VARCHAR2) – Build / Revision of when the item was extracted.
- `CREATED_BY` (VARCHAR2) – User Name of who created the record.
- `CREATE_DATE` (DATE) – Date the Item was created.
- `UPDATED_BY` (VARCHAR2) – User Name who last updated the record.
- `UPDATE_DATE` (DATE) – The date the record was modified
- `HEIGHT` (NUMBER) – Item Height (applies only to form items).
- `WIDTH` (NUMBER) – Item Width (applies only to form items).
- `ITEM_LENGTH` (NUMBER) – Item Character Length ( applies only to form items).
- `SUBCLASS_GROUP` (VARCHAR2) – Parent Class the item is inheriting from (applies only to form items).
- `COMMENTS` (VARCHAR2) – Comments added by the user who changed the record.
- `OBJ_IND` (VARCHAR2) – Internal - Object indicator for the record.
- `FORM_NAME` (VARCHAR2) **NOT NULL** – Name of the Form.
- `DATATYPE` (VARCHAR2) – Type of data: Varchar2, Number, Date (applies only to form items).
- `TAB_IND` (VARCHAR2) – Identify if the item is a Translation item or a form item.

## Synonyms
- opera (weight 4.789999999999991)