# OPERA.REQUEST_TYPE_TEMPLATES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `REQUEST_ID` (VARCHAR2) **NOT NULL** – Stores the request type ID for linking.
- `TEMPLATE_ID` (NUMBER) **NOT NULL** – Stores the template ID created in SC$ATTACHMENT table.
- `DESCRIPTION` (VARCHAR2) – Stores the template description.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `ID` (NUMBER) **NOT NULL** – Unique Template ID.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REQUEST_TYPE_TEMPLATES.TEMPLATE_ID **constraint** OPERA.SC$ATTACHMENT.ATTACH_ID (confidence 0.9)
- OPERA.WORK_ORDERS.REQUEST_TYPE_TEMPLATES_ID **constraint** OPERA.REQUEST_TYPE_TEMPLATES.ID (confidence 0.9)