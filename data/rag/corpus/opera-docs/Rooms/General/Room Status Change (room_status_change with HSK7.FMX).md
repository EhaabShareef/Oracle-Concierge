# Room Status Change (room status change with HSK7.FMX)

**Topic**: Rooms
**Category**: General
**Source**: Rooms\General\Room Status Change (room_status_change with HSK7.FMX).md
**Generated**: 2025-10-09T10:55:26.565Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rooms

---

## Documentation Content

# Room Status Change (room_status_change with HSK7.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/room_status_change_help.htm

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
Room Status Change (room_status_change with HSK7.FMX)

The Room Status Change report displays changes made in a room status that was completed by a user, telephone interface, or automatically changed by the system. The report tracks room changes from any housekeeping status to another housekeeping status, and matches what is shown on the user activity log. Housekeeping status changes that are based on the End of Day procedure and the Application Setting for UPDATE OCCUPIED ROOM STATUS will not be reflected in this report.

Note: Changes to front office status (e.g., from occupied to vacant) are not tracked by this report.
Selection Criteria
Stay Date Range

From Date. Select the beginning date for room status changes to display in the report.

To Date. Select the end date for room status changes to display in the report.

From Time. Enter the specific beginning time of when the room change occurred.

To Time. Enter the specific end time of when the room change occurred.
Filter

Room Class. A list of all Room Classes configured for your Property. Default is ‘All’ Room Classes. The filter is only displayed when the General>Room Class application function is set to Y.

Floor. A list of all configured  floors  in your property.

Housekeeping Section. A list of all configured housekeepings sections  in your property.

AM/PM. Select either the AM or PM option button to signify the AM or PM housekeeping section to display.

Room. A list for filtering on specific rooms.

User. A list for filtering on specific users.

Group By. User, Room Class, Room No., AM Housekeeping Section, PM Housekeeping Section

Sort Order. Chronological, User, Room No.
