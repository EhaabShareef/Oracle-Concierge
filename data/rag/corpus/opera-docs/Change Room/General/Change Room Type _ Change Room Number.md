# Change Room Type   Change Room Number

**Topic**: Change Room
**Category**: General
**Source**: Change Room\General\Change Room Type _ Change Room Number.md
**Generated**: 2025-10-09T10:55:16.081Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Change Room

---

## Documentation Content

# Change Room Type / Change Room Number

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/changeroomtype_chgrooms.htm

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
Change Room Type / Change Room Number

Several utilities are available to handle special rooms management situations. Both are accessed via the Utilities>Property Config>Change Rooms selection.
Change Room Type for a Room Number

The Change Room Type for a Room Number utility allows you to change the room type associated with a room.

 

See Change Room Type for a Room Number.
Change Room Type to Another Room Type

The Change Room Type to Another Room Type utility allows for a properties' specified room types on rooms, blocks, and reservations to be changed to another configured room type. Running this routine will update room types for in-house reservations and blocks, and reservations and blocks whose arrival date is the current business date or a future date. Room type is not changed on reservations or blocks for a past date.

See Change Room Type to Another Room Type.
Change Room Number to Another Room Number

This option is intended for quickly changing one room number to another corresponding room number. This feature was especially designed for use when an ORS system has been in existence at a property where a PMS system is being activated.

 

See Change Room Number to Another Room Number.
Room Type Change Utility Error Handling

Once this utility is run, a log displays to indicate a successful completion of the desired task. The log will also display if a business block needs to be corrected prior to successfully completing the desired task. This log is stored on the application server in the webtemp directory. When a task is completed successfully, the last entry of the log will display a message: "Process Finished" followed by a date and time stamp.

If the task cannot be completed due to incorrect information in a business block, the log then identifies the block by its block ID number along with an explanation of what must be corrected before the utility can continue. Once the business block as been corrected, the utility must be restarted.
