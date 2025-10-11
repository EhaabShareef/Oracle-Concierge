# Change Room Type for a Room Number

**Topic**: Change Room
**Category**: General
**Source**: Change Room\General\Change Room Type for a Room Number.md
**Generated**: 2025-10-09T10:55:16.072Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Change Room

---

## Documentation Content

# Change Room Type for a Room Number

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/change_room_type_for_a_room_number.htm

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
Change Room Type for a Room Number

When a room type needs to be changed for a configured room number, this can be completed by selecting the Utilities>Property Config>Change Rooms>Change Room Type for a Room Number menu option.

Note: This utility requires that no current or future reservations be reserved for the room number, that it is not scheduled in any house assignments, that it has no no-show reservations associated with the room number, etc., for the room type attribute to be changed.

You cannot change the room type of a room number that is configured as a Component Room room type.

You cannot change the room number from a Can Be Meeting Room room type to a room type that is NOT a Can Be Meeting Room. A message appears: Room cannot be changed to a Room Type that is not a Can Be Meeting Room.
Change Room Type Screen

Note: This utility tool may take some time to complete the update, which can affect other users currently working in the application.
Changing Room Types for Rooms that are Part of Component Rooms

The Change Room Type for a Room Number utility cannot be used to change the room type of a room number that is part of a component room. If you attempt to do so, you will receive a warning message.

To change the room type of a physical room that is part of a component room you will need to delete the component room, change the physical room's room type, then rebuild the component room under a new Component Room room type.

For example, assume room 101 (room type DLX) and room 102 (room type SUPD) comprise a component room, room 1012  (room type SUI). You want to change room 101 from a DLX room type to a TOWER room type. First, delete component room 1012. Create a new Component Room room type, SUI2, which includes a TOWER room and a SUPD room. Next, change the room type of room 101 to TOWER. Finally, rebuild component room 1012 as a SUI2 room by adding room 101 (TOWER room type) and room 102 (SUPD room type).
