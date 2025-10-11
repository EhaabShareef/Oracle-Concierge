# Room Status Alert

**Topic**: Rooms
**Category**: General
**Source**: Rooms\General\Room Status Alert.md
**Generated**: 2025-10-09T10:55:26.563Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rooms

---

## Documentation Content

# Room Status Alert

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/room_status_hkalert.htm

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
Room Status Alert

The Room Status Alert screen appears during check out and room move operations when there is a question of the appropriate room status for the room being vacated.

During check out of a Due Out reservation, this screen only appears if the room had been assigned a room status of Clean or Inspected immediately prior to the checkout.  This screen does not appear if the room status is Dirty.

But during the check out of Day Use reservations, the value defined by the Rooms Management>Default Day Use Room Status application setting controls what the Day Use Room Housekeeping status will automatically be updated to upon the check out of the reservation. If the application setting does not have a value defined for it, then the Room Status Alert is displayed for the user to select the status.

Note: The Inspected status is available if the Rooms Management>Inspected Status application function is set to Y. The Pickup status is available if the Rooms Management>Pickup Status application function  is set to Y.

During a room move for an in-house guest or for an early departure check out, you are always prompted by the Room Status alert screen.

Select the button that corresponds to the room status you want to assign to the room.

For check outs, the Dirty button is pre- selected by default.
For room moves and early departures, the Front Desk>Room Move Room Status application setting may be used to specify a default room status other than Dirty for the room being vacated.  For example, if this parameter is set to Pickup, the Pickup button will be pre-selected on the Room Status screen.

See Also

Room Moves
Check Out
