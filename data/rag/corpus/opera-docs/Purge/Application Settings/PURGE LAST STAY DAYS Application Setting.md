# PURGE LAST STAY DAYS Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE LAST STAY DAYS Application Setting.md
**Generated**: 2025-10-09T10:55:24.981Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE LAST STAY DAYS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/purge_last_stay_days_param.htm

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
PURGE LAST STAY DAYS Application Setting

Group.  PROFILES

Type.  Setting

Application.

ORS (global)

PMS

S&C

Description. Enter the number of days after which a guest profile is purged if there is no stay activity.

Internal Name. PURGE_LAST_STAY_DAYS

Property Determination. For example, if the setting is 100 days and the guest's last stay was 100 or more days ago, the profile will qualify for the purge.

Activation / Inactivation Rules. 

<none>

Available Values.

Choose the number of days from the list of values. This value can only be greater than the value that is defined for the Profiles>Purge Days application setting.

If a value is not defined for this setting, then the purge routine will not remove any guest profile based on last stay days.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting will also be used with the following to determine which profiles are purged for the Profile Purge routine:

Profiles>Purge Days application setting

Profiles>Purge Days for Incomplete Profiles application setting

Profiles>Purge Exclude Restricted and Cash Only application parameter

Profiles>Purge Address Country application setting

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
