# OPERA.DEPARTMENT

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `DEPT_ID` (VARCHAR2) **NOT NULL** – Department code
- `DEPT_NAME` (VARCHAR2) **NOT NULL** – Description of the department
- `DEPT_MANAGER_PAGER` (VARCHAR2) – Pager number of department manager
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `CAN_DELETE_YN` (VARCHAR2) – Can this particular code be deleted
- `ORDER_BY` (NUMBER) – Display Sequence.
- `MESSAGE_TEXT` (VARCHAR2) – Text of an email message sent when a new user is created in My Fidelio.
- `DEPT_EMAIL` (VARCHAR2) – Department E-Mail Address.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `ALLOW_ON_TASK_SHEET_YN` (VARCHAR2) – Indicates if Reservation Traces related to this Department will appear on Housekeeping Task Sheets.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.EVENT$ITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.EVENT$ITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.EVENT$ITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.EVENT$MENUITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.EVENT$MENUITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.EVENT$MENUITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.GEM$ITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.GEM$MENUITEMC_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.DEPT_LOGBOOK.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.DEPT_LOGBOOK.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.DEPT_LOGBOOK.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.GEM$MENUITEM_DEPARTMENT.RESORT **constraint** OPERA.DEPARTMENT.RESORT (confidence 0.9)
- OPERA.GEM$MENUITEM_DEPARTMENT.DEPT_ID **constraint** OPERA.DEPARTMENT.DEPT_ID (confidence 0.9)
- OPERA.GEM$MENUITEM_DEPARTMENT.CHAIN_CODE **constraint** OPERA.DEPARTMENT.CHAIN_CODE (confidence 0.9)
- OPERA.DEPARTMENT.RESORT **constraint** OPERA.RESORT.RESORT (confidence 0.9)