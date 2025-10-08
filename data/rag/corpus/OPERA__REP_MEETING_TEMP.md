# OPERA.REP_MEETING_TEMP

## Columns
- `REPORT_ID` (NUMBER) **NOT NULL** – Unique ID for each instance of a report that is run
- `TEXT` (VARCHAR2) – Event label to printed on the event bar
- `PATTERN` (VARCHAR2) – Event bar pattern, used for b&w printing
- `WAITLIST` (VARCHAR2) – value appears in second column of event grid
- `BEGIN_DATE` (DATE) – Event Start Date
- `SHORT_NAME` (NUMBER) – References a footnote
- `ROOM_RESORT` (VARCHAR2) – Meeting Room Property
- `PART` (NUMBER) – Updated to 2, when cell is wrapped and moved into second part of the grid
- `LINE_START_YN` (VARCHAR2) – Y for each cell (event or gap or lead) that should be place at the start of the grid
- `HEADER_YN` (VARCHAR2) – Y is cell is a Header cell
- `Y_TITLE` (VARCHAR2) – Resource Title
- `COLOR` (VARCHAR2) – H for header cells, color-name for events, NULL for empty cells
- `ID` (NUMBER) **NOT NULL** – Unique ID of each report cell
- `PRINT_YN` (VARCHAR2) – Each event cell is repeated twice and when wrapping occurs, for the second record is Y
- `X_LENGTH` (NUMBER) – Length of cell in 15-minute interval

## Synonyms
- opera (weight 4.789999999999991)