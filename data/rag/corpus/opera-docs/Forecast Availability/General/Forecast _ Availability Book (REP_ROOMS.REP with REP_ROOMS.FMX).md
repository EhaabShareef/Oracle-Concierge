# Forecast   Availability Book (REP ROOMS.REP with REP ROOMS.FMX)

**Topic**: Forecast Availability
**Category**: General
**Source**: Forecast Availability\General\Forecast _ Availability Book (REP_ROOMS.REP with REP_ROOMS.FMX).md
**Generated**: 2025-10-09T10:55:19.666Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Forecast Availability

---

## Documentation Content

# Forecast / Availability Book (REP_ROOMS.REP with REP_ROOMS.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_rooms_help.htm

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
Forecast / Availability Book (REP_ROOMS.REP with REP_ROOMS.FMX)

The Rooms Availability and Forecast report parameter screen has options allowing you to print the rooms availability report as well as the rooms forecast report. These two reports form a unit, that combined, paints an accurate picture of the on-the-books group business for the coming months compared to targets and budgets.

The availability sheet contains several sections of different data. It summarizes the day-by-day group business by booking status and compares it against the Sales Allowance (if existing). Also on a per day basis the contract figures, target figures, current total pick-up are displayed and several variances are calculated. At the bottom of this sheet the monthly group budget prints and can also be compared against the figures currently on the books.
The rooms forecast sheet will show a daily breakdown of number of rooms booked versus number of rooms picked-up for each group horizontally across the page, so that a whole month's worth of business can be viewed at once.
Note: Due to the fact that this report uses configured periods as date parameters rather than calendar dates, this report cannot be used with the Report Scheduler.

This report is primarily meant as a forecast tool, not as a report that will report production. Therefore the figures on this report, if printed for past dates, should not be balanced or compared against any of the booking production reports. This report can be run in PMS-only properties as well as in S&C.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Date Range - Include Past Dates. Select this option to allow this report to print dates prior to the current date.

Period From/To. Allows the selection of a date range either spanning one or several calendar months or fiscal periods, depending on how the hotel has been configured.

Rooms Availability/Forecast. Select the appropriate check box if only the forecast sheet should print, only the availability sheet, or both.

Origin. Business block origin. Select the down arrow to choose from the following (available values depend on the active modules and licenses):

ORS (ORS Application)
SFA (SFA Application)
PMS (PMS Application)
SC (SC Application)
EXT (External System)
Name. Possible options are Business Block Name or Primary Account Name. Whatever option is chosen here will print on the booking forecast sheet.

Note: When this report is printed by Account Name, the following logic is used: If a Company profile is attached to the booking, then the Company profile will print. If no Company profile is attached, but an Agent profile is present, then the Agent profile will print. If no Company and no Agent profiles are attached, but a Source profile is present, then the Source profile will print.

Status. Only bookings of the selected statuses will be included in the report.

Note: The data on the Rooms Forecast and Rooms Availability reports is sorted by status code in the configured sequence order.

Summary Info Status. Allows the selection of one or several combined statuses that will be used to be compared to contract, pick-up, and target figures in the summary section of the report. These statuses will also be combined for a group ADR and Total Room Revenue for each date.

Budget Status 1&2. Allows the selection of one or several status in each filter field to compare against the group budget for the month.

RevPOR Type. Select the LOV of configured catering revenue types. The catering revenue that is linked to the revenue types selected here will be taken into account when calculating the revenue per occupied room on the forecast sheet (the catering revenue of the selected types plus the room revenue divided by number of room nights make up the calculation of the RevPOR figures). The RevPOR calculation considers Forecast Revenue when the Use Forecast Revenue Only check box is selected on the Event screen.

Note: For Master Allocations, calculations RevPOR are based on the number of available rooms, not the number of rooms blocked.

Market Segment. Will include only bookings of the market segments chosen in this field.

Net Revenue. Select this check box  to display Net room revenues. When this flag is NOT selected, gross room revenue will be calculated.

Print Contract Rooms. (Available when the Forecast check box is selected.) Select the Print Contract Rooms check box to print an additional line for each business block with the total number of Contracted rooms per day.

Currency. Select the currency in which the revenues on this report will display.
Report Data

The Availability Book

At the top of the report the calendar month or fiscal period is shown, along with the corresponding dates.

The Rate Protect and/or Non Compete bar is available when either or both the Blocks > Rate Protect and Blocks > Non Compete application parameters are set to Y. If any booking is designated non compete on a given date, NC appears above that date; if any booking is rate protect on a given date, RP appears above the date. Rate protect means that no other groups should be booked  using rates lower than those assigned to the block that is flagged as rate protect. The rate protect flag can be applied to all or selected dates of the flagged block. Non compete means that no competing accounts (accounts having the designated NC Industry code) should be booked at the same time as this block. The non compete flag can be applied to all or selected dates of the flagged block.

The Events bar indicates the first letter of any events entered on the Property Calendar.

The first section of the availability book is made up of the total per booking status and period of the data that is displayed in detail on the forecast book. The totals per status that shown are: average rate, total number of room nights, total revenue, followed by a breakdown of room nights day-by-day for the whole month for the appropriate status across the page. If the hotel operates with a sales allowance, the total rooms per day allocated to the sales allowance will print above the first status total. Following the status details a ‘Rooms Available’ line will print. The totals that are displayed in this line are calculated by deducting all room nights of deduct-inventory status from the total sales allowance for the day. The last line in this section shows the sum of all rooms by day that are lined to bookings. Even lost and canceled status total are added in order to arrive at the total (if these have been included in the status selection).

The second part of the availability book contains section titled summary information. All information that is printed in the section pertaining to current revenue and average rates depends on the ‘Summary Information Status’ filter .The average rate and revenue for each day in the printed month will show, followed by details of contracted room nights, revenues and average rates, picked-up room nights (picked up rooms are never reported for Master Allocations), revenues and average rates, and daily targets for room nights, revenues and average rates if these have been entered. Subsequent rows will show the calculated variance of current figures to contract figures (as entered into the contract room grid on each booking, if used) as well as the calculated variance of current figures to daily targets. All of the above figures are calculated and displayed on a day-by-day basis. For Master Allocations, calculations are based on available rooms, not the number of rooms blocked.

The last section of the report shows the group budget figures that have been entered for the month and the status summaries for the whole month of those statuses that have been selected in budget status 1 and budget status 2 in the filter form. The totals for the statuses selected in budget status 2 will be compared against the budget and the variance printed.

The Forecast Book

The report is grouped by booking status in order by sequence (as defined in Configuration > Reservations > Business Blocks > Status Codes). Within each status code group, bookings are sorted by arrival date. The second section of the report displays data per period.
Status

The first line per booking contains the internal booking ID number, the booking name or primary account name depending on what had been chosen in the Name filter on the report order form, and the market code. The rooms owner initials will print next.
The Rate Protect and/or Non Compete bar is available when either or both the Blocks > Rate Protect and Blocks > Non Compete application parameters are set to Y. If the booking is designated non compete on a given date, NC appears above that date; if the booking is rate protect on a given date, RP appears above the date. Rate protect means that no other groups can be booked using rates lower than those assigned to the block that is flagged as rate protect. The rate protect flag can be applied to all or selected dates of the flagged block. Non compete means that no competing accounts (accounts having the designated NC Industry code) should be booked at the same time as this block. The non compete flag can be applied to all or selected dates of the flagged block. For non compete bookings, the NC Industry code is shown in the Industry column.
For each block there is an Average Rate for the month, RevPOR (Revenue Per Occupied Room) which is calculated by adding room revenue and catering revenue of the catering revenue types selected on the filter and then dividing the total sum by the total number of room nights, and Room Revenue for the month.
The rest of the line is divided into number of days of the appropriate month or fiscal period and shows the number of room nights booked on each day for the booking. The second line contains the pickup figures (picked up rooms are never reported for Master Allocations), per day. And, if the 'Print Contract Rooms' check box is selected on the report order form, the third row contains the number of contracted rooms per day. Each line has a total for the month.
For each status there is a Total Rooms Revenue and Total Average Rate.
When Status is not an ACTUAL, the Avg Rate = Total Rooms Revenue / Total Room Nights (blocked).
When Status is an ACTUAL status, the Avg Rate = Total Rooms Revenue / Pickup Room Nights.Period

Highlighted in the gray bar, are the Period Totals.

The first figure is the Total Room Nights, then total Pickup Room Nights and, if the 'Print Contract Rooms' check box is selected in the report order form, the third figure is the total Contract Room Nights per period.
Beneath those figures are the Total Room Revenue and the Average Rate per period. For business blocks in an ACTUAL status, Picked up rooms and Picked up room revenue are considered.
Note: When the application function Blocks > Master Allocations is active, and a Master Allocation is included on this report, these blocks are indicated by an asterisk(*) to the left of the Business Block Names, as well as in the footer.
Rooms Availability Report

Rooms Forecast Report
