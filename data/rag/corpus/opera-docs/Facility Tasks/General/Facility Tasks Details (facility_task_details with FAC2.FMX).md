# Facility Tasks Details (facility task details with FAC2.FMX)

**Topic**: Facility Tasks
**Category**: General
**Source**: Facility Tasks\General\Facility Tasks Details (facility_task_details with FAC2.FMX).md
**Generated**: 2025-10-09T10:55:19.338Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Facility Tasks

---

## Documentation Content

# Facility Tasks Details (facility_task_details with FAC2.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/facility_task_details_help.htm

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
Facility Tasks Details (facility_task_details with FAC2.FMX)

The Facility Task Details report displays all reservations, checked in and checked out, that have facility tasks assigned. When printing the full report, it is broken down by Facility Task and also displays a Facility Task Summary at the end.
Facility Task Details Filter
Date Range

From Date. Populated with the current business date by default, enter or select another date to start the report results for. Only the current business date or any date in the future can be selected and dates before the current business date will not be allowed.

To Date. Populated with the current business date by default, enter or select the date to end the report results with. This date cannot be earlier than the current business date and cannot be earlier than the date entered in the From Date field.
Filter

Facility Tasks. Select the down arrow to choose specific facility Tasks to include in the report results.

Facility Codes. Select the down arrow to choose Facility Codes to include in the report.

Note: In the event both Facility Task and Facility Codes are selected, the report will display those Facility Tasks that are associated with the selected Facility Codes.

For Example: If only a few Facility Codes are selected  (Facility Tasks left null), if only 1 Facility Tasks is  found that is associated with the selected Facility Codes, the report will only display that Facility Tasks associated with the selected Facility Codes.

Room Type. Select the down arrow to choose Room Types to display in the report output.

Sort Order. Room Number (default), Room Type.
Report Output

In the report output, the results will be displayed in ascending order either by Room Number or Room Type. Then basic information about the reservation, including Guest Name, Reservation Status, VIP, Arrival Date, Departure Date, and the number of Adults and Children. Then in the last column, if any Facility Codes are attached to the Facility Task for the reservation, then these will all be displayed. If multiple tasks are assigned to a room, a single facility task will display by room number based upon priority.
