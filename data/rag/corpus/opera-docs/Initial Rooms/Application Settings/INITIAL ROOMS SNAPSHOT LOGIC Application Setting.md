# INITIAL ROOMS SNAPSHOT LOGIC Application Setting

**Topic**: Initial Rooms
**Category**: Application Settings
**Source**: Initial Rooms\Application Settings\INITIAL ROOMS SNAPSHOT LOGIC Application Setting.md
**Generated**: 2025-10-09T10:55:20.788Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Initial Rooms

---

## Documentation Content

# INITIAL ROOMS SNAPSHOT LOGIC Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/initial_rooms_snapshot_logic_param.htm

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
INITIAL ROOMS SNAPSHOT LOGIC Application Setting

Group.  Blocks

Type.  Setting

Application. PMS

                    S&C

                    ORS

Description.  Which method should be used for capturing the Initial Rooms Snapshot.

Property Determination.

Activation / Inactivation Rules. 

The App Setting Initial Rooms Snapshot Logic is only visible when the parameter Block Snapshots is Active.

The Initial Snapshot must be Active in Config> Database>Snapshot Setup.

Available Values.

N - Based on Creation Date of Room Grid.

When N is selected, the End of Day Procedure 'Block Initial Snapshot Capture'  (pms_grgrid2.Allotment_snapshot_capture) is activated. When the night audit is run on the date that the first record is written into the room grid, a snapshot of the room grid will be taken as the INITIAL snapshot.

S - Based on Booking Status Changing from Non-Deduct to Deduct.

When the booking is changed from a non-deduct to deduct status, a snapshot of the room grid will be taken as the INITIAL snapshot.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

rep_individual_postcon

Permissions.

<none>

Other Areas.

<none>
