# OPERA.GEM$MENU_COURSE_DETAILS

## Columns
- `COURSE_NAME` (VARCHAR2) – Course name for the associated Menu.
- `CHOICE_COUNT` (NUMBER) – Number of Choices allowed from the given course for the associated Menu.
- `INSERT_DATE` (DATE) – The date the record was created.
- `INSERT_USER` (NUMBER) – The user who created the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `UPDATE_USER` (NUMBER) – The user who modified the record.
- `COURSE_ID` (NUMBER) **NOT NULL** – Course ID.
- `MENU_ID` (NUMBER) **NOT NULL** – Menu ID to which the Course is linked to.
- `COURSE` (NUMBER) **NOT NULL** – Course order for the associated Menu.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `COURSE_DESCRIPTION` (VARCHAR2) – Description of the course for the associated Menu.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.GEM$MENU_COURSE_TRANSLATION.COURSE_ID **constraint** OPERA.GEM$MENU_COURSE_DETAILS.COURSE_ID (confidence 0.9)
- OPERA.GEM$MENU_COURSE_DETAILS.MENU_ID **constraint** OPERA.GEM$MENU.MENU_ID (confidence 0.9)