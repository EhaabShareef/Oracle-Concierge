# Guest Service Status

**Topic**: Guests
**Category**: General
**Source**: Guests\General\Guest Service Status.md
**Generated**: 2025-10-09T10:55:20.252Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Guests

---

## Documentation Content

# Guest Service Status

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/guest_service_status_hskgss.htm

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
Guest Service Status

Select Rooms Management > Housekeeping > Guest Service Status  to set and manage the Do Not Disturb and Make Up Room guest service notations. This screen is available when the ROOMS MANAGEMENT > GUEST SERVICE STATUS application function is set to Y.

The Guest Service Status screen (HSK_GSS) shows the guest service statuses for all currently occupied rooms. A room can have either a Do Not Disturb Status (DND), a Make Up Room (MUP) status, or no guest service status.

Notes: The Do Not Disturb status is displayed on the Telephone Operator screen, as applicable. Once a room is placed in a Do Not Disturb status, the addition of new tasks is inhibited, and the room will not be shown on the Turndown report.
Search Criteria

Room Status. Select the check boxes that correspond to the room status you want to include in the search. All options are selected by default.

From Room / To Room. Select a range of room numbers to search.

Service Status. Select the down arrow to choose the guest service status you want to search for. The default is all statuses (blank).

Building. Select the building.

Room. Select the down arrow to choose the occupied room you want to search for. The default is all occupied rooms (blank).

Task. Select the task.

Floor. Select the floor.

Features. Select the feature.

Section. Select the section.

Odd Rooms / Even Rooms. Select odd or even room numbers.
Fields

Room. Room number.

Room Type. Room type for this room.

Room Status. Housekeeping room status.

FO Status. Front office status (e.g., VAC, OCC).

Service Status. Guest service status (Do Not Disturb, Make Up Room).

Floor. Building floor where the room is located.

Room Class. Room class for this room.

Reservation Status. Status of the guest's reservation (e.g., Arrived, Checked In, Due Out, Stayover).
Buttons

Resv. Display the reservation associated with the highlighted room.

Report. Preview and/or print the hk_details report ,automatically filtered to show only occupied rooms. The report has an additional column to display the guest service status.
Setting the Guest Service Status

Note: When OPERA is interfaced with a Messerschmitt system, the guest service status is set automatically through the interface. In this case, the guest service status cannot be manually changed on the Guest Service Status screen.

Select the down arrow in the Service Status column to set the guest service status for that room. The LOV allows you to choose Do Not Disturb or Make Up Room.

Following are some details about the behavior of the guest service status:
In instances where there is a guest room move, OPERA will always clear the DND status and/or the MUP status when the Messerschmitt interface is not active. When the Messerschmitt interface is active, the interface is expected to update the guest service status.
When a room has a MUP status, the status is removed during the End of Day process, unless the Messerschmitt interface is active. The DND status is unaffected by the end of day process.
When the Messerschmitt interface is active, all statuses carry over to the next day.
Upon guest check out, the DND and MUP statuses are removed unless the Messerschmitt interface is active. When the interface is active, these statuses remain in effect until they are reset by the interface.
