# OPERA.HK_ASSIGNMENT_CREDIT_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `HK_RULE_CODE` (VARCHAR2) **NOT NULL** – Task Assignment Rule Code.
- `HK_RULE_TYPE` (VARCHAR2) **NOT NULL** – Task Assignment Rule Type: [T]ravelling Rule, [M]iscellaneous Rule, [F]acility Task Rule, [S]pecial Rule
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – Description.
- `PREFERENCE_SEQ_ID` (NUMBER) – Preference_seq_id for Specials.
- `FACILITY_TASK_CODE` (VARCHAR2) – Facility Task Code
- `MIN_FACILITY_TASK` (NUMBER) – Minimum number of the facility task that must be assigned to a sheet before the rule is applicable to that sheet.
- `ALL_BUILDINGS_YN` (VARCHAR2) **NOT NULL** – Rule applies to all buildings.
- `AUTOMATIC_SUN_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Sundays.
- `AUTOMATIC_MON_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Mondays.
- `AUTOMATIC_TUE_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Tuesdays.
- `AUTOMATIC_WED_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Wednesdays.
- `AUTOMATIC_THU_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Thursdays.
- `AUTOMATIC_FRI_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Fridays.
- `AUTOMATIC_SAT_YN` (VARCHAR2) – Indicates if rule is to be automatically applied during breakouts generated on Saturdays.
- `ADDITIONAL_CREDITS` (NUMBER) **NOT NULL** – Additional Credit to be added to the Task Sheet.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user who modified the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user who inserted the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was inserted.
- `INACTIVE_DATE` (DATE) – Date this records was made inactive.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `CREDITS_BASED_ON` (VARCHAR2) – Additional credits based on: Multiple [F]loors, Multiple [B]uildings, Multiple [S]ections, Multiple Section [G]roups.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.HK_ASSIGNMENT_CREDIT_RULES.PREFERENCE_SEQ_ID **constraint** OPERA.PREFERENCES$.PREFERENCE_SEQ_ID (confidence 0.9)