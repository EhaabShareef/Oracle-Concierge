# ADDITIONAL TASK ASSIGNMENTS Application Setting

**Topic**: Additional Task
**Category**: Application Settings
**Source**: Additional Task\Application Settings\ADDITIONAL TASK ASSIGNMENTS Application Setting.md
**Generated**: 2025-10-09T10:55:13.792Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Additional Task

---

## Documentation Content

# ADDITIONAL TASK ASSIGNMENTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/additional_task_assignments_param.htm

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
ADDITIONAL TASK ASSIGNMENTS Application Setting

Group.  ROOMS MANAGEMENT

Type.  Setting

Application.

PMS

Description. Additional Task Sheets to be created during the Generate Automatic Task Assignment process.

When the 'No Service Task Sheet' option is selected, an additional Task Sheet will be created that contains all rooms that are not scheduled for service.

When the 'Do Not Disturb Task Sheet' option (available when Function GUEST SERVICE STATUS is active) is selected, all Rooms that are set to Do not Disturb via the Guest Service Status screen will be assigned to a separate Task Sheet.

Leaving this setting blank keeps the original Task Assignment functionality.

Internal Name. ADDITIONAL_TASK_ASSIGNMENTS

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Blank - Neither Task Sheet is generated

DND - Do Not Disturb Task Sheet (Only available when the Rooms Management>Guest Service Status application function is set to Y)

NSR - No Service Task Sheet

Both - Selecting both the DND and NSR options for the application setting will generate both Task Sheets

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting is only available when the Rooms Management>Simple Task Assignment application function is set to N.

Affected Areas

Menus / Screens / Fields.

Configuration>Rooms Management>No Service Reasons

 

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
