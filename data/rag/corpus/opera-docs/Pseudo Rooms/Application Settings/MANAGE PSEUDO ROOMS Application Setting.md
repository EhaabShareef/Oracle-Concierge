# MANAGE PSEUDO ROOMS Application Setting

**Topic**: Pseudo Rooms
**Category**: Application Settings
**Source**: Pseudo Rooms\Application Settings\MANAGE PSEUDO ROOMS Application Setting.md
**Generated**: 2025-10-09T10:55:24.909Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Pseudo Rooms

---

## Documentation Content

# MANAGE PSEUDO ROOMS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/manage_pseudo_rooms_param.htm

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
MANAGE PSEUDO ROOMS Application Setting

Group.  RESERVATIONS

Type.  Setting

Application.

ORS (Property)

PMS

 

Description. OPERA allows selecting the way to manage Pseudo Rooms during End Of Day procedure: to allow auto check in for Pseudo Rooms in DUE IN status, and/or to allow auto check in Pseudo Rooms when they are checked out.

Internal Name. MANAGE PSEUDO ROOMS

Property Determination. You can select both options for the setting. When either setting is selected, the "Allow Auto Check In" option is available on the Room Types configuration screen (PMS > Setup > Configuration > Reservations > Room Classifications > Room Types).

After an upgrade process, properties that had AUTO CHECK IN FOR PSEUDO ROOMS application setting active will automatically have MANAGE PSEUDO ROOMS application setting active with the ALWAYS CHECKED IN option selected.

When only the CHECK IN value is selected or if no value is selected, the "Always Checked in" option is not displayed on the Reservations > Update Reservation > Options > Privileges screen.

Activation / Inactivation Rules. 

<none>

Available Values.

ALWAYS CHECKED IN – AUTO CHECK IN PSEUDO ROOMS WHEN THEY ARE CHECKED OUT. Selecting this option replaces Auto Check In functionality for Checked Out PM reservations during the End Of Day procedure. This is the default setting.

CHECK IN - AUTO CHECK IN PSEUDO ROOMS IN DUE IN STATUS. Selecting this option allows Auto Check In to Pseudo Room reservations that are in a DUE IN status during the End of Day procedure.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

When only the CHECK IN value is selected or if no value is selected, the "Always Checked in" option is not displayed on the Reservations > Update Reservation > Options > Privileges screen.

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
