# PURGE EXCLUDE RESTRICTED AND CASH ONLY Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE EXCLUDE RESTRICTED AND CASH ONLY Application Setting.md
**Generated**: 2025-10-09T10:55:24.975Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE EXCLUDE RESTRICTED AND CASH ONLY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/purge_exclude_restricted_and_cash_only_param.htm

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
PURGE EXCLUDE RESTRICTED AND CASH ONLY Application Setting

Group.  PROFILES

Type.  Parameter

Application.

ORS (global)

PMS

S&C

Description. Do not purge guest profiles that are restricted or cash only.

Internal Name. PURGE_EXCLUDE_CASH_IND

Property Determination. Along with the values that are set for this application setting, the Profile Purge routing will also consider the values set for other Profiles>Purge application settings when the Profile Data Purge routine is run. This gives the property greater flexibility in deciding which profiles will be purged.

Note: This parameter deals with just codes and has nothing to do with the restriction. This is for LEGACY configuration.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting will also be used with the following to determine which profiles are purged for the Profile Purge routine:

Profiles>Purge Days application setting

Profiles>Purge Days for Incomplete Profiles application setting

Profiles>Purge Address Country application setting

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
