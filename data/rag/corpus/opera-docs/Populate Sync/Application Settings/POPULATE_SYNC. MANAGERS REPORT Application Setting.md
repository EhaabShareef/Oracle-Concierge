# POPULATE SYNC. MANAGERS REPORT Application Setting

**Topic**: Populate Sync
**Category**: Application Settings
**Source**: Populate Sync\Application Settings\POPULATE_SYNC. MANAGERS REPORT Application Setting.md
**Generated**: 2025-10-09T10:55:24.001Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Populate Sync

---

## Documentation Content

# POPULATE/SYNC. MANAGERS REPORT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/SYNC.htm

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
POPULATE/SYNC. MANAGERS REPORT Application Setting

Group.  OBI

Type.  Parameters

Application.

OBI

ORS (Property)

Description. Allows population and synchronization of data in the OBI Manager's Report Table (REP_MANAGER) from selected properties that do not have an active PMS license code. When the OBI and ORS license codes are active, ORS users can select properties not having PMS active and not uploading datamart messages (such as those properties in MyFidelio), to enable them to provide Managers Report data to OBI. By selecting this parameter, these properties' data would be included in the OBI Manager's Report Table for use by cubes and reports. After the properties are enabled with this parameter, they can be selected through Utilities>ORS>Synchronize Utilities>Synchronize OBI Data Mart Utility>Sync. Managers Report to populate the table in OBI. Also, in the OPERA Scheduler, the BI-Maintain Cubes Job runs daily where the Managers Report Table gets populated and synchronized for these enabled properties. Data includes the current Business Date and two previous days (to account for time zone differences). For properties with active PMS license codes or for which datamart messages are uploaded from the PMS, this parameter is not necessary.

Internal Name. POP_SYNC_REP_MANAGER

Property Determination. In ORS, select the property through the property LOV in the application setting.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Utilities>ORS>Synchronize Utilities>Synchronize OBI Data Mart Utility>Sync. Managers Report

Utilities>Opera Scheduler>BI-Maintain Cubes

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

Data mart: Rep_manager

Cube: Daily Summary
