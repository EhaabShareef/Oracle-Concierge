# OPERA.MEMBERSHIP_ROOM_LABEL_GROUPS

## Columns
- `MEM_ROOM_GROUP` (VARCHAR2) **NOT NULL** – Room group.
- `LABEL` (VARCHAR2) **NOT NULL** – Room label.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP chain code.
- `INSERT_USER` (NUMBER) – The user that created the record.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.MEMBERSHIP_ROOM_LABEL_GROUPS.CHAIN_CODE **constraint** OPERA.MEMBERSHIP_ROOM_GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.MEMBERSHIP_ROOM_LABEL_GROUPS.MEM_ROOM_GROUP **constraint** OPERA.MEMBERSHIP_ROOM_GROUPS.MEM_ROOM_GROUP (confidence 0.9)