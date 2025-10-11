# MAX SNAPSHOTS IN PACE CUBE Application Setting

**Topic**: Max
**Category**: Application Settings
**Source**: Max\Application Settings\MAX SNAPSHOTS IN PACE CUBE Application Setting.md
**Generated**: 2025-10-09T10:55:21.687Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Max

---

## Documentation Content

# MAX SNAPSHOTS IN PACE CUBE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/max_snapshots_in_pace_cube_param.htm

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
MAX SNAPSHOTS IN PACE CUBE Application Setting

Group.  OBI

Type.  Setting

Application.

ORS

Description. Maximum Snapshot Days that can be RUNNING or BUILDING at once when rebuilding PACE and Monthly PACE Cubes. 0 means all Snapshot days.

Example: If the Pace Cube has 40 snapshots to build and this application setting is set to 5, once the first 5 snapshots start to build, OPERA will start loading the data for the next set of 5 snapshots. This will reduce the wait time between builds.

Internal Name. OBI_MAX_SNAPSHOT_IN_PACE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Select a value from 1 to 366.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This is a resource intensive operation. Ensure that the OBI > OBI_DAILY_SNAPSHOT_TYPE setting is set to a reasonable value.

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
