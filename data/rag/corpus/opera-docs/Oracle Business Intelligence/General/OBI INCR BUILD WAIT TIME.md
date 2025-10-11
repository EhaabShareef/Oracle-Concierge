# OBI INCR BUILD WAIT TIME

**Topic**: Oracle Business Intelligence
**Category**: General
**Source**: Oracle Business Intelligence\General\OBI INCR BUILD WAIT TIME.md
**Generated**: 2025-10-09T10:55:23.331Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oracle Business Intelligence

---

## Documentation Content

# OBI INCR BUILD WAIT TIME

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/OBI_INCR_BUILD_WAIT_TIME_param.html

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
OBI INCR BUILD WAIT TIME

Group.  OBI

Type.  Settings

Application.

OBI

Description. The amount of time to wait (in minutes) after a successful Daily Build of cubes before the system submits an Incremental Build Job for properties who may have new datamart data and want to add that to their cubes. The OBI Incremental Build Job is a convenient process for multi-property environments whose properties are in different time zones and the datamart data gets refreshed at different times during the Night Audit. Users configure the OBI Incremental Build Job per cube and these jobs monitor the Daily Build job to see if it was successful and if any new data has been generated since the last successful Daily Build; then the process waits the selected amount of time indicated in this setting (i.e. 90 minutes) and submits the OBI Incremental Build Job. See BI Cube Maintenance for more information.

Internal Name. OBI_INCR_BUILD_WAIT_TIME

Property Determination.

Activation / Inactivation Rules. 

Active OBI license (

Available Values.

1 - 1440 minutes (60 is the default)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Opera Scheduler

All OBI Cubes

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
