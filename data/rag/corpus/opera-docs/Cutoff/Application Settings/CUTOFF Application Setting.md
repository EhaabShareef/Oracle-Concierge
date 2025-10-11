# CUTOFF Application Setting

**Topic**: Cutoff
**Category**: Application Settings
**Source**: Cutoff\Application Settings\CUTOFF Application Setting.md
**Generated**: 2025-10-09T10:55:17.623Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cutoff

---

## Documentation Content

# CUTOFF Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cutoff_param.htm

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
CUTOFF Application Setting

Group.  BLOCKS

Type.  Parameter

Application.  PMS

                      S&C

                      ORS

Description. Activate the Cutoff functionality for Cutoff Days / Cutoff Date and Cutoff Procedure.

Property Determination. Do you want OPERA to automatically release unused rooms back to the house from a block on a given date or do you wish for this to be a manual process? Allotted rooms for a group that are not picked up by a certain date or number of days prior to the group’s arrival can be released back to house inventory for pickup by other group or individual reservations. To release all unused allotments at one time, the cutoff function is used. Rooms can be cut off for an individual block or for all blocks at one time.

Activation / Inactivation Rules. 

If the cutoff functionality is not activated, then OPERA will internally see the cutoff values for each of the days of the block as the actual block date and as such internally the rooms will be cutoff on the night that they were due to be used.  This function does not affect the manual Cutoff button.  A business block can still be cutoff manually through the Cutoff button.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Business Block Header
Reservations>Quick Business Block Header
Reservations>Blocks>Business Block>Room Grid>Range ("Cutoff Days" & "Cutoff Date")

Reports & Report Forms.

resblockbycutoffdate

Permissions.

BLOCK CUTOFF

Other Areas.

<none>
