# OPERA.EXT_POS_DEFINITION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `RECORD_TYPE` (VARCHAR2) **NOT NULL** – Record Type. (Eg. MAJOR_GROUP, FAMILY_GROUP,  MENU_DEF)
- `RECORD_TYPE_ID` (VARCHAR2) **NOT NULL** – ID of Record_Type column. Eg. Menu ID.
- `RECORD_DESC` (VARCHAR2) **NOT NULL** – Record description.
- `MAJOR_GROUP` (VARCHAR2) – Major Group ID.
- `MENU_ITEM` (VARCHAR2) – Menu Item ID.
- `MENU_ITEM_DESC` (VARCHAR2) – Menu Item Desc.
- `MAJOR_GROUP_DESC` (VARCHAR2) – Major Group Description.
- `FAMILY_GROUP` (VARCHAR2) – Family Group ID.
- `FAMILY_GROUP_DESC` (VARCHAR2) – Family Group Desciption.
- `DISCOUNT_YN` (VARCHAR2) – Discount Flag.
- `DISCOUNT_PCNT` (NUMBER) – Discount Percent.
- `CHARGE_TIP_YN` (VARCHAR2) – Charge Tip Flag.
- `TENDER_MEDIA_TYPE` (VARCHAR2) – Tender Media type.
- `ORDER_BY` (NUMBER) – Order By sequence.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `INACTIVE_DATE` (DATE) – The date this record becomes invalid for use in the system. User enterable..

## Synonyms
- opera (weight 4.789999999999991)