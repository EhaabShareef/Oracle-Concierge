# OBI PAST DATA CALCULATION METHOD

**Topic**: Oracle Business Intelligence
**Category**: General
**Source**: Oracle Business Intelligence\General\OBI PAST DATA CALCULATION METHOD.md
**Generated**: 2025-10-09T10:55:23.335Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oracle Business Intelligence

---

## Documentation Content

# OBI PAST DATA CALCULATION METHOD

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/OBI_PAST_DATA_CALCULATION_METHOD_PARAM.htm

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
OBI PAST DATA CALCULATION METHOD

Group.  OBI

Type.  Settings

Application.

OBI

PMS

ORS (Global)

Description. Users can choose whether they want to compare past figures of rooms, revenues, etc. based on the day of the week or by date only. The calculation method is for past data in the Reservation PACE cube. Valid selections are:

DAY = past data is calculated for the same day of the same week in the previous year/week (i.e. Snapshot Date is Friday May 27, 2011. Previous year (YAGO) day comparison will be Friday May 28.
DATE = past data is calculated for the same date of the previous period irrespective of the day of the week (i.e.  Snapshot Date is Friday May 27, 2011. Previous year (YAGO) date comparison will be Thursday May 27.
Note: The process will only apply to data calculated since the day the setting is activated. If the old data needs to be refreshed, then a Full Build of the Reservation PACE Cube is required.

Internal Name. OBI_PAST_DATA_CALCULATION_METHOD

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

DATE

DAY

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservation PACE Cube Reports

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
