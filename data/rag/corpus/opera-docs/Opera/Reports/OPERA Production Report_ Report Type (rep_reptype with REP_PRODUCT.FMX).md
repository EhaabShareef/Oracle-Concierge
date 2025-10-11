# OPERA Production Report  Report Type (rep reptype with REP PRODUCT.FMX)

**Topic**: Opera
**Category**: Reports
**Source**: Opera\Reports\OPERA Production Report_ Report Type (rep_reptype with REP_PRODUCT.FMX).md
**Generated**: 2025-10-09T10:55:22.888Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Opera

---

## Documentation Content

# OPERA Production Report: Report Type (rep_reptype with REP_PRODUCT.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/21360.htm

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
OPERA Production Report: Report Type (rep_reptype with REP_PRODUCT.FMX)

The OPERA Production: Report Type report compiles performance data from selected properties in a prior period and compares it to data in a current period. Reservations can be based on either the arrival date of the stay or the date the information was entered into the system. Report options include company name, travel agent, source, group, profile, or rate code, and the report can only be generated for a single option at a time. For example, the report can be generated for travel agents only.

The report displays the percentage of change between the two periods for reservations, room nights, revenue, average daily rate, and average length of stay, and also displays grand totals for each of the major categories.

A summary of the report filters displays at the bottom of the last page of the report.

Selection Criteria

Property. Select the properties from the list of values.

Resv. Date Type. Select "Arrival Date" or "Insert Date".
Date Range

Current From Date. Enter or select the first date to include in the date range for the current period.

Current To Date. Enter or select the last date to include in the date range for the current period.

Prior From Date. Enter or select the first date to include in the date range for the prior period.

Prior To Date. Enter or select the last date to include in the date range for the prior period.
Filters

Exclude Net Reservations. Select this checkbox to exclude net reservations. A field appears to the right of the checkbox. Select the down arrow to access the Reservation Status screen and select the types of net reservations to exclude.

CRO Sources. Select this checkbox to include CRO sources only.

Comparative Only. Select this checkbox to include comparative properties only.

Note: Comparative Properties are properties that are active during all dates selected on the date ranges of the query. Selecting the Comparative Only checkbox indicates that a check must be performed against the property begin date and the property end date to determine if the property is active for the requested period.

Zero Rates Only. Selecting this checkbox to include reservations with a zero ($0.00) rate.
Options

Company. Select to filter by company profile ID.

Travel Agent. Select to filter by travel agent profile ID.

Source. Select to filter by source profile ID.

Group. Select to filter by group profile ID.

Profile. Select to filter by profile.

Rate Code. Select to filter by rate code.

Variable field. The field label changes based on the option button (option) selected. For example, if the Company option button is selected, the field label will display "Company".

Group By. Select whether to group the report output by profile, chain code, channel, or property.
Report Output
