# DEFAULT DAY USE ROOM STATUS Application Setting

**Topic**: Defaults
**Category**: Application Settings
**Source**: Defaults\Application Settings\DEFAULT DAY USE ROOM STATUS Application Setting.md
**Generated**: 2025-10-09T10:55:17.892Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Defaults

---

## Documentation Content

# DEFAULT DAY USE ROOM STATUS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_day_use_room_status_param.htm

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
DEFAULT DAY USE ROOM STATUS Application Setting

Group. ROOMS MANAGEMENT

Type. Setting

Application.

PMS

OVOS

Description. Automatically sets the Housekeeping Status to the selected value during the Check Out process for a Day Use Room with a current status of Clean or Inspected (available when the Rooms Management > Inspected Status application function is set to Y.).

Internal Name. DEFAULT_DAY_USE_ROOM_STATUS

Property Determination. By defining a value for this application setting, OPERA will automatically change the housekeeping status for the Day Use Room when the reservation checks out of it. This eliminates the need for the Front Desk agent to choose one of the options from the Housekeeping options and ensures that the room is made up by Housekeeping and not assigned to a new guest.

Activation / Inactivation Rules. 

<none>

Available Values.

CLEAN

DIRTY

INSPECTED (available when the Rooms Management > Inspected Status application function is set to Y.)

PICKUP (available when the Rooms Management > Pickup Status application function is set to Y.)

BLANK - Continues to display the Housekeeping Status options.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Check Out

Quick Check Out

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
