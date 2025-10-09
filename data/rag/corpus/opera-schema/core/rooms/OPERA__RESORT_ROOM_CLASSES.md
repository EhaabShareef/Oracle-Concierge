# OPERA.RESORT_ROOM_CLASSES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `ROOM_CLASS` (VARCHAR2) **NOT NULL** – The room class which is valid at this property -
- `SELL_SEQUENCE` (NUMBER) – Display sequence
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `DESCRIPTION` (VARCHAR2) – Description of the room class
- `CAN_DELETE_YN` (VARCHAR2) – Can the room class be deleted Y/N

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ROOM.RESORT **constraint** OPERA.RESORT_ROOM_CLASSES.RESORT (confidence 0.9)
- OPERA.ROOM.ROOM_CLASS **constraint** OPERA.RESORT_ROOM_CLASSES.ROOM_CLASS (confidence 0.9)
- OPERA.RATE_TRANSLATION.RESORT **constraint** OPERA.RESORT_ROOM_CLASSES.RESORT (confidence 0.9)
- OPERA.RATE_TRANSLATION.ROOM_CLASS **constraint** OPERA.RESORT_ROOM_CLASSES.ROOM_CLASS (confidence 0.9)
- OPERA.RESORT$_ROOM_CATEGORY.RESORT **constraint** OPERA.RESORT_ROOM_CLASSES.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.RESORT **constraint** OPERA.RESORT_ROOM_CLASSES.RESORT (confidence 0.9)
- OPERA.CC_AUTH_RULES.ROOM_CLASS **constraint** OPERA.RESORT_ROOM_CLASSES.ROOM_CLASS (confidence 0.9)
- OPERA.RESORT_ROOM_CLASSES.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)
- OPERA.RESORT$_ROOM_CATEGORY.ROOM_CLASS **constraint** OPERA.RESORT_ROOM_CLASSES.ROOM_CLASS (confidence 0.9)