# Period Setup

**Topic**: Period
**Category**: Setup
**Source**: Period\Setup\Period Setup.md
**Generated**: 2025-10-09T10:55:23.884Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Period

---

## Documentation Content

# Period Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/period_setup_1.htm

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
Period Setup

If the CASHIERING > PERIOD DEFINITION application function is set to Y, select System Configuration > Cashiering > Period Definition > Period to open the Period Setup screen to set up your property's fiscal periods. If the OPERA Vacation Ownership Suite license code is active, select Setup > Configuration > Ownership > Period Definition > Year to set up the property's fiscal year.

OPERA Fiscal Period Reporting is designed for properties that do not use the monthly calendar for their reporting and therefore need to define other reporting periods. Once the period structure has been created, you can print property revenue reports according to the fiscal periods that have been defined.

Fiscal periods are set up after the year has been defined (System Configuration > Cashiering > Period Definition > Year). Periods may be set up automatically, according to one of several popular schemes; or manually, period by period, if custom periods are required.

Note: The first fiscal period of the year might not start before the start date of the fiscal year, and the last fiscal period of the year might not end after the end date of the fiscal year. For example, if your fiscal year 2012 starts on July 1, 2012, the first fiscal period in 2012cannot begin on or before June 30, 2012.
Search Criteria

Year. Select the drop down arrow to choose the year. Years are set up from the System Configuration > Cashiering > Period Definition > Year menu option.

Period. To find a specific period, select the down arrow and choose the period. Select All to see all periods.

Calendar/Fiscal. Use either the Calendar or Fiscal option buttons to filter search results by each period type.
Grid Fields

Year. Year.

Period. Period identifier.

Description. Description of the period.

Start Date. Beginning date of the period.

End Date. Ending date of the period.

Days. Number of days in the period.
Adding Periods

Select New to create a period and all its relevant information. The Period Setup - New screen appears.

Single Period. Select this option button to manually configure each fiscal period in the fiscal year (e.g., January 1 - January 15, January 16 - February 1, ... etc.).

Cycle Period. Select this option button to automatically set up a year's worth of reporting periods based on a regular cycle. The date range defined for the year in the Year field is divided according to the cycle scheme you choose. The Cycle options are available in the lower screen when the Cycle Period option button is selected. Select the Cycle option button that corresponds to  the manner in which the year range is to be divided into periods. Options include:

4 Week (28 Day) Period: 13 equal periods of 28 days each (the default).
4,4,5 Week Period: 12 periods in a 4,4,5 week pattern
4,5,4 Week Period: 12 periods in a 4,5,4 week pattern
5,4,4 Week Period: 12 periods in a 5,4,4 week pattern.
Calendar Period. 12 periods corresponding to the 12 months in the calendar year. (This option is still available if the fiscal year selected in the Year field — i.e., January 1 through December 31.) When using Cycle 5 (Calendar Period), only create the calendar periods to fall within the defined Year and 1st day of the period is the 1st day of a month and the last day of the period is the last day of a month. For Example:  If the year is defined as January 1 2005 - June 30, 2005 and Cycle 5 is selected, only create 6 months for Jan - June.
Select the OK button and OPERA automatically creates all fiscal periods for this year, following the scheme you specified. When creating periods according to a cycle, the Period, Description, Start Date, and End Date are not user-definable. OPERA numbers the periods consecutively starting at 1, with the prefix defined in the Prefix field. Period start and end dates depend on the cycle scheme you select.

Year. Select the down arrow to choose the year to configure periods.

Period. Number of the period. Generally, each year is numbered independently, beginning with 1. Duplicates are not allowed.

Description. Enter a description of the period. By default, the description will be configured as "Period <n> of <year>." where <n> is the number in the Period field and <year> is the fiscal year.

Start Date. Clicking inside the Description field automatically enters the start date for the Period you entered, or you can select a date from the calendar dialog box.

End Date. Clicking inside the Description field automatically enters the end date for the Period you entered, or you can select a date from the calendar dialog box.

Period Prefix. Enter a prefix. The default prefix is P.
Editing Periods

Highlight a period on the Period Setup screen and select Edit to change the Period designation, Description, Start Date, or End Date of the period. OPERA checks and warns you if you enter overlapping dates. However, you need to make sure that no dates are left out if you make manual changes. Calendar Years and Periods inserted with SID are viewable in the Application. For both the Calendar Years and Calendar Periods users may only edit the Description field.

See Also

Year Setup
