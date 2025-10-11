# PURGE MINIMUM STAYS Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE MINIMUM STAYS Application Setting.md
**Generated**: 2025-10-09T10:55:24.984Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE MINIMUM STAYS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/purge_minimum_stays_param.htm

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
PURGE MINIMUM STAYS Application Setting

Group.  PROFILES

Type.  Setting

Application.

ORS (global)

PMS

S&C

Description. Purge guest profiles whose number of stays is less than the minimum number of stays defined in this setting.

Internal Name. PURGE_MIN_STAYS

Property Determination. Along with the values that are set for this application setting, the Profile Purge routing will also consider the values set for other Profiles>Purge application parameter and settings when the Profile Data Purge routine is run. This gives the property greater flexibility in deciding which profiles will be purged.

Activation / Inactivation Rules. 

<none>

Available Values.

Choose a minimum number of stays from the list of values. If a value is not defined here, the profile will not be considered for minimum stays at all and will be purged based on the PURGE DAYS regular setting.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting will also be used with the following to determine which profiles are purged for the Profile Purge routine:

Profiles>Purge Days application setting

Profiles>Purge Days for Incomplete Profiles application setting

Profiles>Purge Exclude Restricted and Cash Only application parameter

Profiles>Purge Last Stay Days application setting

Profiles>Purge Minimum Stays application setting

Affected Areas

Menus / Screens / Fields.

Utilities>Utilities>Opera Scheduler

ORS>Miscellaneous>Scheduler

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>

For Example
Property defines the following:
Profiles>Purge Address Country application setting = AU (Australia), US (United States), JP (Japan)
Profiles>Last Stay Days application setting = 90
Profiles>Purge Exclude Restricted and Cash Only application parameter = N
Profiles>Purge Minimum Stays application setting = 2

Result
When the Profile Purge routine is run, all guest profiles from Australia, United States, and Japan whose last Stay Days are after 90 Days, regardless of whether the reservation was Restricted or Cash Only, and which had 2 or less stays at the property, will be purged.
