# Yearly Forecast (stat forecastyearly with GEN1.FMX)

**Topic**: Yearly Forecast
**Category**: General
**Source**: Yearly Forecast\General\Yearly Forecast (stat_forecastyearly with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:29.104Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Yearly Forecast

---

## Documentation Content

# Yearly Forecast (stat_forecastyearly with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/stat_forecastyearly_help.htm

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
Yearly Forecast (stat_forecastyearly with GEN1.FMX)

The yearly forecast report displays all reserved rooms in a summary breakdown of either Deduct(D) or Non-Deduct(ND). The Reservation Type determines whether the Room reserved is of a Deduct or Non Deduct Status. The figure represents both Reservations and rooms held against a Block, but does not include block rooms when the block status is INQUIRY, REGRET and LOST. The report output is displayed by month, with a separator line after each occurring Sunday to assist in reading the report.

The report can be run for any date range, but only one year will print per page. If the dates selected are in the past, the Non Deduct column will be populated with zeroes for those past dates.  There will not be an indicator separating the statistical versus forecasted figures.

Note: Pseudo rooms are not included in the displayed figures.

When printing the report, the last page will be a line graph to offer a visual comparison of the Non Deduct Rooms/Guest, Deduct Rooms/Guests, Total Occupied Rooms/ Total Guests, and Potential Rooms/Guests. But if running the report for Fiscal, a second query is run to gather the graph data. This second query has to be run in order to be sure that the periods are displayed in the correct order.

The following will display at the end of each month:

Totals. Sum of the column for D and ND for the month (only the days selected to print).

Potential – Total number of rooms that could be sold in the property.  Does not take into account OOO Rooms.

Note: When filtering for Guests, the Potential number is calculated by the number of rooms per room type multiplied by the maximum occupancy multiplied by the number of days in the month that the report is run for.

Ind. D – Total Rooms Reserved of a Deduct from Inventory Status that are not associated with a Block.

Ind. ND - Total Rooms Reserved of a Non Deduct from Inventory Status that are not associated with a Block.

Blk. D - Total Rooms Reserved of a Deduct from Inventory Status that are associated with a Block.

Blk. ND - Total Rooms Reserved of a Non Deduct from Inventory Status that are associated with a Block.

Ttl. D + ND – Total of All Deduct and Non Deduct Rooms reserved.

% D – Total Deduct divided by Potential.

% D+ND – Total Deduct plus Non Deduct divided by Potential.
GEN1.FMX
Date Range

From Date. Manually enter, or select the calendar to choose, the beginning date for the results of the report to be generated from.

To Date. Manually enter, or select the calendar to choose, the end date for the results of the report to be generated to.
Filter

Room Class. Multi Select LOV for filtering on specific Room Classes.  The Room Class filter is only displayed when the General>Room Classes application function is active.

Calendar. Select the Calendar option button to display the results by each month that falls within the date range that was selected. Each month is represented by a column, separated by a solid vertical line, in the report and each row represents the day of the month.

Fiscal. Select the Fiscal option button to display the results of the report by each fiscal period that falls within the date range selected. Each Fiscal period can make up more than one column, but each fiscal period is separated by a solid vertical line. Each calendar month is represented by a column and the day is represented by a row on the report to display the months that the fiscal period covers.

Rooms. Figures represented are based on the number of Rooms attached to the Reservation.

Guests. Figures represented are based on the number of Guests attached to the Reservation.
