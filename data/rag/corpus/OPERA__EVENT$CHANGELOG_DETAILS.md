# OPERA.EVENT$CHANGELOG_DETAILS

## Columns
- `CHANGE_ID` (NUMBER) **NOT NULL** – Change ID from EVENT$CHANGELOG
- `FIELDNAME` (VARCHAR2) **NOT NULL** – Column Name from one of the following tables. 1.GEM$EVENT, 2.EVENT$RESERVATION, 3.EVENT$ITEM
- `OLD_VALUE` (VARCHAR2) – Old outgoing value. Will be filled up while deleting and updating.
- `NEW_VALUE` (VARCHAR2) – New incoming value into the column.  Will be filled up while inserting and updating.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `CHAIN_CODE` (VARCHAR2) – The Chain code of the chain for which this record belongs to.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$CHANGELOG_DETAILS.CHANGE_ID **constraint** OPERA.EVENT$CHANGELOG.CHANGE_ID (confidence 0.9)