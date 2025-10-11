# Creating a Guest Key

**Topic**: Guests
**Category**: General
**Source**: Guests\General\Creating a Guest Key.md
**Generated**: 2025-10-09T10:55:20.220Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Guests

---

## Documentation Content

# Creating a Guest Key

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/creating_a_guest_key.htm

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
Creating a Guest Key

To create a guest key card, select the Keys option button on the Interface Menu, select the Create Guest Key option button, and then select the OK button. The Guest List screen appears.
Search Criteria

Name. Enter the last name of the guest.

First Name. Enter the first name of the guest.

Room. Enter the room number.

Checked-In guests. Select this check box and only include guests that have already checked-in in the query. This check box will be disabled when the application setting IFC>RESTRICT KEYS FOR RESERVATIONS NOT CHECKED-IN is set to Y and you do not have the user permission IFC>OVERRIDE ROOM KEY CREATE.
Grid

Room. The room number.

Name. The last and first name of the guest.

Arrival. The guest's arrival date.

Departure. The guest's departure date.
Buttons

Highlight your choice on the Guest List screen and select the appropriate button, depending on the function you want to perform.

Pin. Select this button to retrieve the pin code used to access the guest room. The Key Pin Code prompt appears, allowing a user to view and/or print the pin number.

Note: The Pin button and Key Pin Code prompt only display when the user is given the View/Print Key Pin User Permission. The Pin button is grayed-out without the user permission, but the user can still request new or duplicate keys and receive the PIN response if the IFC Application Setting 'Key Response' is set to WAIT.

Duplicate. Select this button to create a duplicate key card.

Re-encode. Select this button to re-encode a key card.

Lost. Select this button to replace a lost key card.

See Also

Interfaces Menu
Working with the Keys Option Button
