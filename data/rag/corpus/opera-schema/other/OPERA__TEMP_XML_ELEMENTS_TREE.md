# OPERA.TEMP_XML_ELEMENTS_TREE

## Columns
- `ELE_ID` (NUMBER) **NOT NULL** – XML element unique id.
- `PARENT_ID` (NUMBER) – XML element parent id means id of parent node.
- `ELE_CONTENT` (XMLTYPE) – Content of element.
- `ELE_NAME` (VARCHAR2) – Element Name.
- `SESSION_ID` (NUMBER) – Session id of payload.
- `ORDER_BY` (NUMBER) – Represent order of elements with in same level of hierarchy.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TEMP_XML_ELEMENTS_TREE.PARENT_ID **constraint** OPERA.TEMP_XML_ELEMENTS_TREE.ELE_ID (confidence 0.9)