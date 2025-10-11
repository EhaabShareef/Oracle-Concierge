# Queue Reservation Activity (qresv activity with HSK8.FMX)

**Topic**: Queue Reservation
**Category**: General
**Source**: Queue Reservation\General\Queue Reservation Activity (qresv_activity with HSK8.FMX).md
**Generated**: 2025-10-09T10:55:25.024Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Queue Reservation

---

## Documentation Content

# Queue Reservation Activity (qresv_activity with HSK8.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/qresv_activity_help.htm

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
Queue Reservation Activity (qresv_activity with HSK8.FMX)

The Queue Reservation report (qresv_activity.rep) shows queue reservation activity for the day or days included in the report period. The report shows which reservations were placed on queue, when they were placed on queue, and how long they were on queue. Also included are totals of queued reservations for each day of the report period and a grand total for the entire report period.

This report is available when the ROOMS MANAGEMENT > QUEUE ROOMS application function is set to Y. (See Queue Reservations and Queue Rush Rooms for details.)
Selection Criteria
Date Range

Select an option button to indicate whether you want to report on queued reservations by reservation arrival dates (the default) or by reservation stay dates.

Arrival Dates. Report will cover queue reservation activity for all reservations having an arrival date that falls within the From Date/To Date period you select.  Only dates less than or equal to the current business date can be entered.

Stay Dates. Report will cover queue reservation activity for all reservations having at least one stay date within the From Date/To Date period you select.

From Date/To Date. Enter a date range to be covered by the report. The current business date is the default.
Filter

Room. Select the down arrow to choose rooms to be covered by the report. PM rooms are not included in the list of values. Only queued reservations assigned to the rooms you select will be included in the report. Leave blank to report regardless of room number.

Reservation Status. Select the down arrow to choose reservation statuses to be covered by the report. Only queued reservations with the statuses you select will be included in the report. Leave blank to report regardless of reservation status.
Display

Notes. Select this check box to include profile notes and/or reservation comments in the report. When this check box is selected, a field with drop down arrow appears. Select the drop down arrow to choose the types of notes and/or comments you want to include in the report.

Sort Order. Default sort order is by Room Number.
Report Output

Date. Date the reservation is placed on queue.

Room Number. Room number assigned to the queued reservation.

Name. Guest's name (last, first, title).

Company/Travel Agent/Source. Company (C), travel agent (T), or source (S)  associated with the reservation. Source is available when the Profiles>Source application function is set to Y.

Departure Date.  Departure date of the queued reservation.

Queue Start Time. Time when the reservation was placed on queue.

Queue End Time. Time when the reservation was taken off queue. Typically, reservations are removed from the queue when a room becomes available and the guest is checked in. Blank if the reservation is still on queue.

Queue Time. Total elapsed hours and minutes (HH:MM) since the reservation was placed on queue.

Previous Stays. Total number of previous stays for the guest whose reservation was on queue.

Profile Notes. Notes attached to the guest profile associated with the reservation on queue. Notes marked as Internal are excluded from the report.

Reservation Comments. Comments attached to the reservation on queue. Comments marked as Internal are excluded from the report.

Total Rooms on Queue for Arrival/Stay Date. Total number of rooms that have been on queue for each date covered by the report.

Grand Total Rooms on Queue. Grand total number of rooms that have been on queue for the period covered by the report.
