# Rate Change Report (res rate compare with RES28.FMX)

**Topic**: Rates
**Category**: Reports
**Source**: Rates\Reports\Rate Change Report (res_rate_compare with RES28.FMX).md
**Generated**: 2025-10-09T10:55:25.342Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Change Report (res_rate_compare with RES28.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/res_rate_compare_rep.htm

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
Rate Change Report (res_rate_compare with RES28.FMX)

The Rate Change Report will show any reservations that had their Rate Code and/or Rate Amount changed on a specific date. This can include, but is not limited to one of the following:

The user overrides the current Rate Amount and/or Rate Code with a new value.
The Rate Amount changes due to Rate Code configuration updates, including a Room Type update, adding/removing Adults/Children, and/or completing a Rate Refresh.
A Share reservation Rate Amount is updated due to, for example, a Full Share reservation being Split.
Adding/Removing a Discount and Rate Code/Rate Amount changes due to adding/removing a Block Code.
The user has the flexibility to include any Reservation Status and the report can be sorted by Name or Room Number.
Rate Change Report Filter
Activity Date

Date. (Populated with the current business date by default) Select the date to run the report for. The report does not allow dates in the future. The date chosen here refers to the actual date that the Rate Amount and/or Rate Code was updated.

Note: The report is based on the system date/time. This means if a change is made at 1:00 am Tuesday and End of Day is run at 2:00 am Tuesday, then the change will show on Tuesday’s report, not Monday's.
Filter

Select the down arrow to select specific reservation statuses from the multi-select list of values to include in the report. Leaving this filter blank will include all reservation statuses in the report output.
Sort Order

Alphabetical, Room No. (When Room Number is chosen Rooms without a Room Number (Due In) will display at the end of the report in Alphabetical order by Name)

Note: When only either the Rate Amount or Rate Code changed and the other remains the same, the report will show the same value in both old and new columns for the item that remained the same.
Report Output

Note: The columns for Room No., C/T/S, and Block Code show the current status of the Reservation at the time the report is printed, not the status at the time the change occurred.

Conf. No. Confirmation number of the reservation that was updated.

Room No. Room number attached to the reservation. If a reservation is Due In and a room number has not been attached, then this column will be blank.

Name. Name attached to the reservation.

Attached Profile Type. Displays the attached profile type (Company, Travel Agent, Source) for the reservation.

Old Rate Code. Rate code that was attached to the reservation before being updated.

New Rate Code. The rate code that the reservation was updated to.

Old Rate Amount. Rate amount that was attached to the reservation before being updated.

New Rate Amount. Rate amount that the reservation was updated to. This value can be populated from the Rate Code update or from an actual update to the rate amount.

Block Code. If the reservation is part of a block, then the Block Code that the reservation is attached to is populated in this column.

User. User ID of the user that made the actual update to the rate code or rate amount.

Date. Date and Time that the update was completed by the user.
Scenario Examples and Report Results

Items displayed in GREEN are not displayed on the report where the items in RED will be displayed on the report.

When the dates of a reservation are changed, OPERA will compare the following in order to determine if a change in Rate Amount/Code exists:

When the dates overlap (New Reservation and old Reservation have dates in common), then OPERA will compare date to date and disregard dates that didn’t exist before.
When the dates do not overlap (New Reservation and old Reservation have no dates in common), then OPERA will compare arrival day with arrival day, day 2 with day 2, day 3 with day 3, etc and disregard any days that the new reservation is longer than the old Reservation.

Reservations with Overlap

Update will NOT Display on Report

Dates

Old Reservation

New Reservation

2/1

 

200.00

2/2

150.00

150.00

2/3

150.00

150.00

2/4

100.00

100.00

2/5

Departure

250.00

2/6

 

Departure

Update WILL Display on Report

Dates

Old Reservation

New Reservation

2/1

 

200.00

2/2

150.00

150.00

2/3

150.00

125.00

2/4

100.00

100.00

2/5

Departure

250.00

2/6

 

Departure

Reservations without Overlap

Update will NOT Display on Report

Dates

Old Reservation

New Reservation

2/1

150.00

 

2/2

150.00

 

2/3

100.00

 

2/4

Departure

 

2/5

 

150.00

2/6

 

150.00

2/7

 

100.00

2/8

 

Departure

Update WILL Display on Report

Dates

Old Reservation

New Reservation

2/1

150.00

 

2/2

150.00

 

2/3

100.00

 

2/4

Departure

 

2/5

 

150.00

2/6

 

125.00

2/7

 

100.00

2/8

 

Departure
