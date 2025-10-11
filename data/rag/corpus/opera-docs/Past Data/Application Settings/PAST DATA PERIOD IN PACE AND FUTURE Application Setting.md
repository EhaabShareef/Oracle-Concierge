# PAST DATA PERIOD IN PACE AND FUTURE Application Setting

**Topic**: Past Data
**Category**: Application Settings
**Source**: Past Data\Application Settings\PAST DATA PERIOD IN PACE AND FUTURE Application Setting.md
**Generated**: 2025-10-09T10:55:23.814Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Past Data

---

## Documentation Content

# PAST DATA PERIOD IN PACE AND FUTURE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_pace_pastdata_from_param.htm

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
PAST DATA PERIOD IN PACE AND FUTURE Application Setting

Group.  OBI

Type.  Setting

Application.

ORS (global)

Description. This parameter indicates how much of past data (Day/Month/Quarter/Year) will be included in the Reservation Pace Cubes and in the Future Reservation Cubes. The Default is MM (Month).

For example, if Snapshot date is Apr 13th 2008 and this parameter has value MM (Month), then Past data from Apr 1st 2008 to Apr 12th 2008 will be included.

If Snapshot date is Apr 13th 2008 and this parameter has value YYYY (Year), then Past data from Jan 1st 2008 to Apr 12th 2008 will be included.

If Snapshot date is Apr 13th 2008 and this parameter has value DD (Day), then only data starting from Apr 13th 2008 will be included.

Internal Name. OBI_PACE_PASTDATA_FROM

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

DD     Start from beginning of Day

MM     Start from beginning of Month

Q       Start from beginning of Quarter

YYYY   Start from beginning of Year

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When the OBI Use Custom Calendar parameter is active, the earliest starting date from all custom calendars will be used.

For example, PAST DATA PERIOD IN PACE AND FUTURE is set to YYYY and OBI Use Custom Calendar is active. The following custom calendars exist:

- Custom calendar A (fiscal year begins 10/1)

- Custom calendar B (fiscal year begins 12/1)

10/1 will be used as the starting date.

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
