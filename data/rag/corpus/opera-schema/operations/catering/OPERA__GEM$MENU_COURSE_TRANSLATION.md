# OPERA.GEM$MENU_COURSE_TRANSLATION

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID.
- `COURSE_ID` (NUMBER) **NOT NULL** – Course ID.
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code.
- `FIELD` (VARCHAR2) **NOT NULL** – Field COURSE_DESCRIPTION,  COURSE_NAME from GEM$MENU_COURSE_DETAILS table.
- `TEXT` (VARCHAR2) – Translation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU_COURSE_TRANSLATION.COURSE_ID **constraint** OPERA.GEM$MENU_COURSE_DETAILS.COURSE_ID (confidence 0.9)
- OPERA.GEM$MENU_COURSE_TRANSLATION.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)