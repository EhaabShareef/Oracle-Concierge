# Rotation Overrides (ovos rotoverrides with OVOS REP1.FMX)

**Topic**: Rotation
**Category**: General
**Source**: Rotation\General\Rotation Overrides (ovos_rotoverrides with OVOS_REP1.FMX).md
**Generated**: 2025-10-09T10:55:26.639Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rotation

---

## Documentation Content

# Rotation Overrides (ovos_rotoverrides with OVOS_REP1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ovos_rotoverrides_help.htm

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
Rotation Overrides (ovos_rotoverrides with OVOS_REP1.FMX)

The OVOS Rotation Overrides report displays units participating in the room type rotation program that were reserved prior to being next in the rotation sequence (based on the rotation points formula. The report displays the reserved room, the room that was overridden, the business date of the override, the reason for the override, and the action taken (such as a new reservation or a room move). In addition, the report displays the number of rotation points earned for both the reserved room and the override room, the OPERA user who made the change, and the date and time the change was made.

With this report, when a room that is next in the rotation sequence is overridden by a room that falls lower in the rotation sequence, then all of the rooms that the lower room in the rotation sequence override will be displayed in the report. See the following example for details:

If the rotation has the following order:

1005
1008
1004
1010
1019

And the user selects 1010, the report will display that 1005, 1008, and 1004 were overridden by room 1010.

To access the Rotation Overrides report, select Miscellaneous>Reports, select the Ownership Group, and then select Rotation Overrides. A prompt appears, allowing a user to enter the selection criteria.
Selection Criteria
Filter

Owner. Select the owner or leave this field blank to include all owners.

Room. Select the room or leave this field blank to include all rooms. If an owner is selected in the Owner field, the list of values only displays the owner's rooms.
