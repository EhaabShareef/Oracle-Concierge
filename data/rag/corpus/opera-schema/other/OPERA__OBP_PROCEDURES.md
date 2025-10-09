# OPERA.OBP_PROCEDURES

## Columns
- `PROCEDURE_NAME` (VARCHAR2) **NOT NULL**
- `FREQUENCY` (VARCHAR2) **NOT NULL**
- `WHEN_TO_EXECUTE` (VARCHAR2) **NOT NULL**
- `NEXT_DATE` (DATE)
- `ACTIVE_YN` (VARCHAR2) **NOT NULL**
- `SEQUENCE` (NUMBER)
- `MANDATORY_YN` (VARCHAR2) **NOT NULL**
- `PROPERTY_SPECIFIC_YN` (VARCHAR2) – This flag identify that user can control that procedure can be set to run property by property or for all properties.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OBP_STATUS.PROCEDURE_NAME **constraint** OPERA.OBP_PROCEDURES.PROCEDURE_NAME (confidence 0.9)