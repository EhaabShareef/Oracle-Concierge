# Reservation Booking Pace (reservation pace with RES7.FMX)

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Booking Pace (reservation_pace with RES7.FMX).md
**Generated**: 2025-10-09T10:55:25.709Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Booking Pace (reservation_pace with RES7.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_pace_help.htm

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
Reservation Booking Pace (reservation_pace with RES7.FMX)

The Reservation Booking Pace captures how many individual and block reservations were on the books on any specific day, and tracks booking trends to maximize revenues. For block reservations, this does not include block rooms when the block status is INQUIRY, REGRET and LOST.

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the RES7.FMX screen.  Choose the property you want to view and select the OK button.  The RES7.FMX screen appears.

You will need to enter a compare date range and a stay date range. OPERA will store the number of reservations for each day, 14 months in the past and months in the future. Room Revenue will be displayed in local currency and will include any revenue posted that is marked as Lodging.

For OPERA to store information to generate this report, the END OF DAY>RESERVATION PACE application parameter must be activated. The night audit procedures will then store the current number of reservations on the books for each day 14 months into the future. Therefore, this report is not going to be useful for comparison until a build of data or history has been done.
Selection Criteria
Compare Date Range

Enter a From and To Date that you would like to compare to each other.  This will be displayed along the top of the report.

Compare From Date.

Minimum = Business Date - 14 Months.

Maximum = Business Date - 1 day.

Default = Business Date - 1 month.

Compare To Date.

Minimum = Compare Date Range From Date + 1 day.

Maximum = Business Date.

Default = Business Date.
Stay Date Range

Enter a From and To Date to include all reservations whose stay dates fall within the selected date range.  This will be displayed as rows vertically down the report.

Stay From Date.

Minimum = Compare Date Range To Date.

Maximum = Compare Date Range From Date + 14 Months.

Default = Business Date.

Stay To Date.

Minimum = Compare Date Range To Date.

Maximum = Compare Date Range From Date + 14 Months.

Default = Business Date + 1 month - 1 day.
Include

Deduct. When selected, the report will include all deduct reservations.

Non-Deduct. When selected, the report will include all non-deduct reservations.
Report Output
Individual Rooms

Available. Number of Individual Rooms available for each of the dates selected for the Compare Date Range for the selected Stay Date Range.

Sold. Number of Individual Rooms available for each of the dates selected for the Compare Date Range for the selected Stay Date Range.

Var. The number difference between the Compare Date Range To Date and the Compare Date Range From Date for the selected Stay Date Range.

A positive number in this column indicates that the number of rooms sold is more for the Compare Date Range To Date for the selected Stay Date Range.
A negative number indicates that the number of rooms sold is more for the Compare Date Range From Date for the selected Stay Date Range.Individual Revenue

Net Room Revenue. Net Room Revenue for each of the dates selected for the Compare Date Range for the selected Stay Date Range.

Var. The number difference between the Compare Date Range To Date and the Compare Date Range From Date for the selected Stay Date Range.

A positive number in this column indicates that the Net Room Revenue is more for the Compare Date Range To Date for the selected Stay Date Range.
A negative number indicates that the Net Room Revenue is more for the Compare Date Range From Date for the selected Stay Date Range.Block Rooms

Sold. Number of Block Rooms sold for each of the dates selected for the Compare Date Range for the selected Stay Date Range.

Var. The number difference between the Compare Date Range To Date and the Compare Date Range From Date for the selected Stay Date Range.

A positive number in this column indicates that the number of block rooms sold is more for the Compare Date Range To Date for the selected Stay Date Range.
A negative number indicates that the number of block rooms sold is more for the Compare Date Range From Date for the selected Stay Date Range.Block Revenue

Net Room Revenue. Net Room Revenue of block rooms for each of the dates selected for the Compare Date Range for the selected Stay Date Range.

Variance. The number difference between the Compare Date Range To Date and the Compare Date Range From Date for the selected Stay Date Range.

A positive number in this column indicates that the Net Room Revenue of block rooms is more for the Compare Date Range To Date for the selected Stay Date Range.
A negative number indicates that the Net Room Revenue of block rooms is more for the Compare Date Range From Date for the selected Stay Date Range.
