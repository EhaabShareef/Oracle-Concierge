# OPERA.TEMPLATE_GDS_DISTRS

## Columns
- `TEMPLATE_ID` (NUMBER) **NOT NULL** – Unique Identifier of Distribution Template.
- `LOCATION_TYPE` (VARCHAR2) **NOT NULL** – Chain (C) or Resort (R).
- `CHAIN_CODE` (VARCHAR2) – Chain code for Chain location type.
- `RESORT` (VARCHAR2) – Resort for Resort location type.
- `CODE` (VARCHAR2) **NOT NULL** – Uniquely identifies the distribution template.
- `DESCRIPTION` (VARCHAR2) – Description of the distribution template.
- `TYPE` (VARCHAR2) – Category of distribution template; Entity detail record.
- `INACTIVE_DATE` (DATE) – Date the record starts to be inactive.
- `ORDER_BY` (NUMBER) – Display sequence.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The use who last modified the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `NEGOTIATED_RATE_YN` (VARCHAR2) – Negotiated Rate flag that applies to all channel distributions attached to this template.

## Synonyms
- opera (weight 4.789999999999991)