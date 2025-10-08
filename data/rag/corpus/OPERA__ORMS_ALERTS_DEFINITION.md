# OPERA.ORMS_ALERTS_DEFINITION

## Columns
- `ALERT_ID` (NUMBER) **NOT NULL** – Primary key for the alert definition.
- `RESORT` (VARCHAR2) **NOT NULL** – Property code.
- `ALERT_NAME` (VARCHAR2) **NOT NULL** – System defined alert name.
- `ALERT_ONLY_YN` (VARCHAR2) – Flag to differentiate between Rule and Alert.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `CODE` (VARCHAR2) **NOT NULL** – Alert Code.
- `ALERT_TEXT` (VARCHAR2) **NOT NULL** – Description of the Alert Text.
- `ALERT_COLOR` (VARCHAR2) – Defines the color that will be displayed in the calendar for this Alert.
- `SEASON_CODE` (VARCHAR2) – Defines the Season in which this Alert will be applied.
- `DAY1` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on First Day of Week.
- `DAY2` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Second Day of Week.
- `DAY3` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Third Day of Week.
- `DAY4` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Fourth Day of Week.
- `DAY5` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Fifth Day of Week.
- `DAY6` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Sixth Day of Week.
- `DAY7` (VARCHAR2) **NOT NULL** – Y/N value to determine if this Alert should be applied on Seventh Day of Week.
- `EVENT_CODES` (VARCHAR2) – Comma delimited list of Event Codes configured for this Alert.
- `DISPLAY_PAGES` (VARCHAR2) – The pages on which this alert should be displayed.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `PRIORITY` (NUMBER) – Priority of the Alert. This determines the priority for the display on the calendar.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ORMS_ALERTS_PARAMETERS.ALERT_ID **constraint** OPERA.ORMS_ALERTS_DEFINITION.ALERT_ID (confidence 0.9)
- OPERA.ORMS_ALERTS_DEFINITION_DATES.ALERT_ID **constraint** OPERA.ORMS_ALERTS_DEFINITION.ALERT_ID (confidence 0.9)