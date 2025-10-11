# Extension Numbers

**Topic**: Extension Numbers
**Category**: General
**Source**: Extension Numbers\General\Extension Numbers.md
**Generated**: 2025-10-09T10:55:19.223Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Extension Numbers

---

## Documentation Content

# Extension Numbers

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/extension_numbers_1.htm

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
Extension Numbers

For most systems, this is done automatically through the interfaces.  This function is specific to certain instances and hotel chains.) The function allows the selection of an Extension number when checking a guest into a room with a single entry door, but that has multiple phone lines.

Available when the General>Extensions application function is set to Y, the Extensions Number form allows a user to assign the extensions to the room. The Extension Numbers form can be accessed before the guest checks in, during check in, during a room move, or anytime that the guest is in-house. But, when an extension for the room has been configured as Mandatory, the extension will have to be assigned when the guest is checking in.

When checking in a component room, then all of the extensions that have been configured for each of the rooms for the component room will be displayed.
Extension Numbers Form

Extn. No. Displays the configured extension number for the room.

Interface Type. Displays the type of interface that the extension number has been configured for. If the extension number is the same per interface type, then only one extension number will be listed. For example, if two lines have been configured for Room 1001, but the prefix of 7 has been selected for both, then only one extension will be displayed in the Extension Numbers form.

Name. Name of the share reservation for the room in which the extensions have been assigned. The Name column is only populated when one of the guests of a share reservation already has the extension assigned to them.
Buttons

OK. When you select OK, appropriate messages and screens appear depending on the circumstances of the move. In particular:

If the room status of the room to which the guest is being moved is Dirty, a message asks whether you wish to continue.
If the Rooms Management>Inspected Status application function is set to Y and the room status of the room to which the guest is being moved is other than Inspected, a message asks whether you wish to continue.
You are prompted to select the room status of the room being vacated. (See Room Status Alert for details.)
If a room condition exists for the room that the guest is being checked in to, then a message prompt is displayed that states "This room has a condition of <room condition>. Do you wish to continue?" Select Yes to continue with the check-in or select No to choose another room for the guest.
If the room change involves a different room type, a message asks whether you wish to continue.
If the room to which the guest is being moved is occupied, you are prompted whether to create a share; if you proceed with the move and create the share, the Share Confirmation screen appears.
If the guest being moved is currently sharing a room, you are prompted whether to move other sharers. See Room Moves for Sharing Guests, below, for details.

See Also

Extensions Overview
Extension Configuration
Check In
