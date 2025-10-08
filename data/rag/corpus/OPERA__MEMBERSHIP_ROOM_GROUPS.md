# OPERA.MEMBERSHIP_ROOM_GROUPS

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `MEM_ROOM_GROUP` (VARCHAR2) **NOT NULL** – Room group.
- `DESCRIPTION` (VARCHAR2) – Description of the room group.
- `ORDER_BY` (NUMBER) – Display sequence.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_ROOM_LABEL_GROUPS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_ROOM_GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_ROOM_LABEL_GROUPS.MEM_ROOM_GROUP **constraint** OPERA.MEMBERSHIP_ROOM_GROUPS.MEM_ROOM_GROUP (confidence 0.9)