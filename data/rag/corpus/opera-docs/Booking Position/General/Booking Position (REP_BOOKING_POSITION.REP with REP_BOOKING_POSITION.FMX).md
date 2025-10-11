# Booking Position (REP BOOKING POSITION.REP with REP BOOKING POSITION.FMX)

**Topic**: Booking Position
**Category**: General
**Source**: Booking Position\General\Booking Position (REP_BOOKING_POSITION.REP with REP_BOOKING_POSITION.FMX).md
**Generated**: 2025-10-09T10:55:15.217Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Booking Position

---

## Documentation Content

# Booking Position (REP_BOOKING_POSITION.REP with REP_BOOKING_POSITION.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_booking_position_help.htm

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
Booking Position (REP_BOOKING_POSITION.REP with REP_BOOKING_POSITION.FMX)

The Booking Position Report illustrates booking positions in a predefined period, either by days in a month or months in a year. This PMS forecast report works together with the application parameter BLOCKS > BOOKING POSITION and will show PMS availability with and without taking the booking positions into considerations. It will give the hotel an occupancy estimate on the travel agency allotments without physically having received reservations against the allotment.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Use the list of values to select a property for which this report should determine booking positions.

Monthly. Select either Monthly or Daily to generate this report. Monthly will return booking positions in a monthly view for an entire year's period (e.g., 2007-01-01 through 2007-31-12).

Daily. Select either Monthly or Daily to generate this report. Daily will return booking positions in a daily view for an entire month's period (e.g., 2007-01-01 through 2007-31-01).

Year. Enter the year for either the Monthly or Daily Report.

Month. When the Daily option is selected, select the month for which to return daily results.

Business Block. Select one or several Business Blocks to view on this report.

Booking Type. Select one or several Booking Types to view on this report.

Booking Status. Select one or several Booking Statuses to view on this report.
Report Data

This report can be viewed by occupancy/availability numbers on a daily basis (looking at the monthly report) or by a more general overview of future availability by month (looking at the yearly report). This example is of the booking position report being ordered by month over the span of one year. Each row of this landscape report contains Booking Type, Account Name, Business Block Name, Block Code, Months January through December, Totals and Percentage.

The Account Name is displayed according to the following profile type hierarchy:

If a Company profile is attached to the business block, the Company profile name appears.
If a Company profile is not attached to the business block but a Travel Agent is attached, the Travel Agent profile name appears.
If neither a Company profile nor a Travel Agent profile is attached to the business block, and a Source profile is attached, the Source profile name appears.
Numbers are reported by room and by persons for each month that the allotment has materialization. Once all bookings are accounted for on this report, a row containing totals for each booking type selected displays, after which a row containing totals for the entire year displays. Additional rows of data are as follows, Individual Rooms, Occupied, Available Rooms, Available Booking Position and Expected Occupancy.

To illustrate how the booking position influence the availability/occupancy see as an example on the attached report sample the month of April.

The total number of occupied rooms from physical reservations is calculated as 466 rooms. The total booking positions (estimated additional reservations that are expected to come in from the listed agencies) for April is 12.  Therefore the total anticipated occupancy for the month of  April from actual reservations and expected reservations (booking positions) is 478.
