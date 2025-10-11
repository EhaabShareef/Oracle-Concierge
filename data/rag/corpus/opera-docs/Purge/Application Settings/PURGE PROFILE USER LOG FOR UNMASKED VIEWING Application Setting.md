# PURGE PROFILE USER LOG FOR UNMASKED VIEWING Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE PROFILE USER LOG FOR UNMASKED VIEWING Application Setting.md
**Generated**: 2025-10-09T10:55:24.986Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE PROFILE USER LOG FOR UNMASKED VIEWING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/purge_profile_user_log_for_unmasked_viewing_param.htm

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
PURGE PROFILE USER LOG FOR UNMASKED VIEWING Application Setting

Group.  PROFILES

Type.  Setting

Application.

OPMS

ORS

S&C

OVOS

Description. Number of days to purge user logs for viewed unmasked Date of Birth, ID Number and Passport Number.

Internal Name. PURGE_PROFILE_USER_LOG_FOR_UNMASKED_VIEWING

Property Determination. Every time a user having the PROFILES > VIEW SENSITIVE INFORMATION ON PROFILES permission views unmasked Passport Number, ID Number, or Date of Birth (when working in schemas where properties are in Korea country mode), a VIEW_UNMASKED_INFO record is inserted into the user activity log. Procedure PURGE_PKG.PURGE_PROFILE  handles purging of the user activity log VIEW_UNMASKED_INFO records. If this application setting is not null, VIEW_UNMASKED_INFO rows in the PROFILE_ACTION table are removed if their creation date is less than the current date minus the number of days set by this parameter. VIEW_UNMASKED_INFO records are not removed from the PROFILE_ACTION table when a profile is purged from the database; these records may exist in the table for a profile that has been deleted.

Activation / Inactivation Rules. 

<none>

Available Values.

Number of days (default: 365). Enter a value from 1 to 365.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Utilities > Utilities > Opera Scheduler

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

If the setting for INACTIVE DAYS FOR GUEST PURGE is set to a value less than the setting for this parameter, users will not be able to view change logs from  the Profile screen or Contact screen if the profile has already  been purged. User logs will still be available from Miscellaneous > User Activity Log.
