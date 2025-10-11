# Budget Definition

**Topic**: Budget
**Category**: General
**Source**: Budget\General\Budget Definition.md
**Generated**: 2025-10-09T10:55:15.232Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Budget

---

## Documentation Content

# Budget Definition

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/budget_definition_1.htm

---

## Summary
Provide a concise 2–5 sentence summary of the topic here.

## Behavior
List the key behaviors, constraints, or side effects.

## Navigation
Document the in-app path.

## Dependencies
List feature flags, modes, licenses, or permissions.

## Keywords
Add short, comma-separated terms.

## Notes
Add caveats, rollout tips, and warnings.

---

## Extracted Text (for reference)
Budget Definition

When the Cashiering>Budgets application function is set to Y, the Budget Definition screen is displayed by selecting Configuration>Cashiering>Budget Definition. Budget definition assists properties with setting budgets per defined period, which then reflect in the property’s reporting statistics. The Total budget displayed in the lower part of the screen can be viewed in the upper grid by amounts attached to Market Codes, Transaction Codes, or Group (revenues linked to a business block as sleeping rooms or events) depending on the option button selected.

Note: This functionality is available to users with the permission Cashiering Config>Budget Definition Configuration granted. In Multi-Property if this permission is granted to a user for one property and not for the alternate properties, this screen is still available in view-only mode for the properties where the permission is not granted. Use the Property list of values to  select the property for which permission has been granted. Where the user has no permissions granted the Search, New and Edit options are disabled.

Search Criteria

Property. Available when the OPP_MHOT Multi-property PMS and/or OPS_MHOT Sales and Catering license codes are active. The single select list of values only shows other properties that have an activated OPP MHOT and/or OPS MHOT license code.

Year. Select the down arrow to choose the year to see budget information.

Fiscal/Calendar. Visible only when the Application Settings>Cashiering>Period Definition function is set to Y thus allowing a property to set up fiscal periods and years, and have key reports give information based on Fiscal and/or Calendar periods.
Grid Displays

When the Market Code or Transaction Code buttons are selected, you see a calendar or fiscal period breakout of revenue, per code, in the upper grid. The lower grid shows total Room Nights, Average Rate, and total Room Revenue for the year and for each period during the year.

When the Group button is selected, total revenue and period by period revenue breakouts are shown for each calendar or fiscal period for each revenue type. Revenue types include Room revenue and, when the OPS<version number> Sales and Catering license is active, separate Catering revenue types. (Catering revenue types are set up  via System Configuration>Catering>Revenue Type Setup.) The lower grid shows total Room Nights, Average Rate, total Room Revenue, and total Catering Revenue and Grand Total Revenue for the year and for each period during the year.

Period changes to the Month if the Calendar option button is selected.

Period column changes to configured Period descriptions, if the Fiscal option button is selected (Period Descriptions are configured via System Configuration>Cashiering>Period Definition>Period).

Group option button displays only if the S&C OPS <version number> license code is activated.

Cat. Revenue totals display if the Group option button is selected and group budgets have been entered.
Available Functions
Market Code Option Button

The grid displays existing budget information defined by Market Code.

Import. Only available when the user has the Cashiering Config>Budget Import permission granted. Select to open the File Upload screen and select a file to upload. Budget data, such as transaction codes, can be imported and uploaded into the system via a CSV file.

Note: The import file (CSV file) only contains budget data for the selected property and year.

New/Edit. To edit existing budget information, select the Edit button. To enter new budget information, select the New button.

The Budget Definition by Market Code screen appears. Select the Year, Month/Period, and Code in the drop down fields and then enter Nights and Revenue values per month/period directly into the grid.
Select OK to save your changes.
Note: The Nights field value can be left blank. If 0 is entered, however, the budget information cannot be saved. A message appears Value must be 1 or higher.
Transaction Code Option Button

The grid displays existing budget information defined by transaction code.

Import. Only available when user has the Cashiering Config>Budget Import permission granted. Select to open the File Upload screen and select a file to upload. Budget data, such as transaction codes, can be imported and uploaded into the system via a CSV file.

Note: The import file (CSV file) should only contain budget data for the selected property and year.

New/Edit. To edit existing budget information, select the Edit button.

To enter new budget information, select the New button. The Budget Definition by Transaction Code screen appears. Select the Year, Month/Period, and Code in the drop down fields and then enter Nights and Revenue values per month/period directly into the grid.
Select OK to save your changes.
Note: The Nights field value can be left blank. If 0 is entered, however, the budget information cannot be saved. A message appears Value must be 1 or higher.
Group Option Button

The grid displays existing budget information defined by revenue group code.

Import. Only available when user has the Cashiering Config>Budget Import permission granted. Select to open the File Upload screen and select a file to upload. Budget data, such as transaction codes, can be imported and uploaded into the system via a CSV file.

Note: The import file (CSV file) should only contain budget data for the selected property and year.

When modifying a CSV file prior to import, if the user opens the file in Excel, the date format will be automatically converted causing the import to fail.  If the CSV file is to be edited prior to importing it, use a program such as Notepad to avoid changing the file format.

New/Edit. To edit existing budget information, select the Edit button. To enter new budget information, select the New button.  

The Budget Definition by Group Code screen appears. Select the Year, Month/Period, and Code in the drop down fields and then select either the Rooms or Catering option button at the bottom of the screen (for either Room Revenue or Catering Revenue Types). For Rooms, enter Nights and Revenue values per month/period directly into the grid. For Catering, enter Revenue per period. Select OK to save your changes.
Sample Import Files
CSV File Example 1 - Market Budget per Calendar
Jan-06,M,CGC,4805,480500
Feb-06,M,CGC,4340,434000
Mar-06,M,CGC,4805,480500
Apr-06,M,CGC,4650,465000
May-06,M,CGC,4805,480500
Jun-06,M,CGC,4650,465000
Jul-06,M,CGC,4805,480500
Aug-06,M,CGC,4805,480500
Sep-06,M,CGC,4650,465000
Oct-06,M,CGC,4805,480500
Nov-06,M,CGC,4650,465000
Dec-06,M,CGC,4805,480500
Jan-06,M,CGA,4805,480500
Feb-06,M,CGA,4340,434000
Mar-06,M,CGA,4805,480500
Apr-06,M,CGA,4650,465000
May-06,M,CGA,4805,480500
Jun-06,M,CGA,4650,465000
Jul-06,M,CGA,4805,480500
Aug-06,M,CGA,4805,480500
Sep-06,M,CGA,4650,465000
Oct-06,M,CGA,4805,480500
Nov-06,M,CGA,4650,465000
Dec-06,M,CGA,4805,480500
Jan-06,M,CGF,4805,480500
Feb-06,M,CGF,4340,434000
Mar-06,M,CGF,4805,480500
Apr-06,M,CGF,4650,465000
May-06,M,CGF,4805,480500
Jun-06,M,CGF,4650,465000
Jul-06,M,CGF,4805,480500
Aug-06,M,CGF,4805,480500
Sep-06,M,CGF,4650,465000
Oct-06,M,CGF,4805,480500
Nov-06,M,CGF,4650,465000
Dec-06,M,CGF,4805,480500
CSV File Example 2 - Market Budget per Period
P1,M,CGC,4805,480500
P2,M,CGC,4340,434000
P3,M,CGC,4805,480500
P4,M,CGC,4650,465000
P5,M,CGC,4805,480500
P6,M,CGC,4650,465000
P7,M,CGC,4805,480500
P8,M,CGC,4805,480500
P9,M,CGC,4650,465000
P10,M,CGC,4805,480500
P11,M,CGC,4650,465000
P12,M,CGC,4805,480500
P1,M,CGF,4805,480500
P2,M,CGF,4340,434000
P3,M,CGF,4805,480500
P4,M,CGF,4650,465000
P5,M,CGF,4805,480500
P6,M,CGF,4650,465000
P7,M,CGF,4805,480500
P8,M,CGF,4805,480500
P9,M,CGF,4650,465000
P10,M,CGF,4805,480500
P11,M,CGF,4650,465000
P12,M,CGF,4805,480500
P1,M,CGP,4805,480500
P2,M,CGP,4340,434000
P3,M,CGP,4805,480500
P4,M,CGP,4650,465000
P5,M,CGP,4805,480500
P6,M,CGP,4650,465000
P7,M,CGP,4805,480500
P8,M,CGP,4805,480500
P9,M,CGP,4650,465000
P10,M,CGP,4805,480500
P11,M,CGP,4650,465000
P12,M,CGP,4805,480500
P1,M,CID,4805,480500
P2,M,CID,4340,434000
P3,M,CID,4805,480500
P4,M,CID,4650,465000
P5,M,CID,4805,480500
P6,M,CID,4650,465000
P7,M,CID,4805,480500
P8,M,CID,4805,480500
P9,M,CID,4650,465000
P10,M,CID,4805,480500
P11,M,CID,4650,465000
P12,M,CID,4805,480500
CSV File Example 3 - Revenue Type Budget Calendar
Jan-11,C,FOOD,,100000
Jan-11,C,BEV,,100000
Jan-11,C,RENTAL,,100000
Jan-11,C,AUDIO,,100000
Jan-11,C,MISC,,100000
Jan-11,G,,1500,1000000
CSV File Example 4 - Revenue Type Budget Period
P1,C,FOOD,,100000
P1,C,BEV,,100000
P1,C,RENTAL,,100000
P1,C,AUDIO,,100000
P1,C,MISC,,100000
P1,G,,1500,1000000
CSV File Example 4 - Transaction Budget Calendar
Jan-06,T,1000,12,120244
Feb-06,T,1000,55,21521
Mar-06,T,1000,54,35453
Apr-06,T,1000,566,65335
May-06,T,1000,25,653653
Jun-06,T,1000,4,2131
Jul-06,T,1000,45,645413
Aug-06,T,1000,59,351
Sep-06,T,1000,45,59475
Oct-06,T,1000,31,6543
Nov-06,T,1000,56,9895543
Dec-06,T,1000,51,54
CSV File Example 4 - Transaction Budget Period
P1,T,1000,12,120244
P2,T,1000,55,21521
P3,T,1000,54,35453
P4,T,1000,566,65335
P5,T,1000,25,653653
P6,T,1000,4,2131
P7,T,1000,45,645413
P8,T,1000,59,351
P9,T,1000,45,59475
P10,T,1000,31,6543
P11,T,1000,56,9895543
P12,T,1000,51,54
