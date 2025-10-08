# OPERA.TEMP_PAYLOAD_XML_ELEMENTS

> This global temporary table will store the XML element tree details during Universal Payload generation.

## Columns
- `ELEMENT_ID` (NUMBER) **NOT NULL** – XML element unique ID.
- `SESSION_ID` (NUMBER) – Session ID of this payload.
- `PARENT_ID` (NUMBER) – XML element Parent ID is the ELE_ID of the parent node.
- `ELEMENT_CONTENT` (XMLTYPE) – Contents of the XML element.
- `ELEMENT_NAME` (VARCHAR2) – XML Element Name.
- `ORDER_BY` (NUMBER) – Represents the order of elements within same level of hierarchy.

## Synonyms
- opera (weight 4.789999999999991)