# OPERA.RATE_HEADER_NEGOTIATED

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RATE_CODE` (VARCHAR2) **NOT NULL** – The rate code for which this record applies.
- `NAME_ID` (NUMBER) **NOT NULL** – The name that has access to this rate.
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes valid for use in the system.
- `END_DATE` (DATE) – The date this record becomes invalid for use in the system.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `ORDER_BY` (NUMBER) – Ordering sequence in which the rate codes are displayed.
- `COMMISSION_CODE` (VARCHAR2) – The commission code for negotiated travel agents and source
- `IFC_CREATED_YN` (VARCHAR2)
- `CA_ID` (VARCHAR2) – Corporate Agreement Account number.
- `ALLOTMENT_HEADER_ID` (NUMBER) – Contract ID that created this negotiated rate.
- `DATABASE_ID` (VARCHAR2) – External Database which can update the record. 

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RATE_HEADER_NEGOTIATED.RESORT **constraint** OPERA.ALLOTMENT$HEADER.RESORT (confidence 0.9)
- OPERA.RATE_HEADER_NEGOTIATED.ALLOTMENT_HEADER_ID **constraint** OPERA.ALLOTMENT$HEADER.ALLOTMENT_HEADER_ID (confidence 0.9)
- OPERA.RATE_HEADER_NEGOTIATED.RESORT **constraint** OPERA.RATE_HEADER.RESORT (confidence 0.9)
- OPERA.RATE_HEADER_NEGOTIATED.RATE_CODE **constraint** OPERA.RATE_HEADER.RATE_CODE (confidence 0.9)
- OPERA.RATE_HEADER_NEGOTIATED.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)