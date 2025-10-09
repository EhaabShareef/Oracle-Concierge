# OPERA.SPARE_PARTS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `PART_GROUP` (VARCHAR2) **NOT NULL** – Category of work to which this part belongs to For Ex:Bolt -- PLUMBING
- `TYPE` (VARCHAR2) – This can be either Spare Part(S)  or a Resource Item(R)
- `PART_CODE` (VARCHAR2) **NOT NULL** – Spare part code
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description of the Spare Part
- `UNIT_PRICE` (NUMBER) – Price of one part

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PARTS_USED.RESORT **constraint** OPERA.SPARE_PARTS.RESORT (confidence 0.9)
- OPERA.PARTS_USED.PART_CODE **constraint** OPERA.SPARE_PARTS.PART_CODE (confidence 0.9)