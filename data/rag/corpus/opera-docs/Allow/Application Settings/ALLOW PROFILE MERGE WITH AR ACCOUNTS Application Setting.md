# ALLOW PROFILE MERGE WITH AR ACCOUNTS Application Setting

**Topic**: Allow
**Category**: Application Settings
**Source**: Allow\Application Settings\ALLOW PROFILE MERGE WITH AR ACCOUNTS Application Setting.md
**Generated**: 2025-10-09T10:55:14.092Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW PROFILE MERGE WITH AR ACCOUNTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/allow_profile_merge_with_ar_accounts_param.htm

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
ALLOW PROFILE MERGE WITH AR ACCOUNTS Application Setting

Group.  PROFILES

Type.  Parameter

Application.

PMS

S&C

ORS

Description.  Ability to merge profiles that have AR accounts in a single property or in different properties in a multi-property environment.

Internal Name. PROFILE_MERGE_AR

Property Determination.  The profiles being merged must meet specific criteria to carry out the merge. See Merge Profiles.

When the Profiles > Allow Profile Merge with AR Accounts application parameter  is set to Y, merging profiles that have AR accounts in a single property or in different properties in a multi-property environment is possible. For the merge to complete, one or both of the profiles must meet certain criteria.

Merging from Profile 2 to Profile 1 - The merging of Profile 2 to Profile 1 will execute if:

The "merge to" profile (Profile 1) does not have an AR Account. The "merge to" profile (Profile 1) inherits the AR Account of the "merge from" profile (Profile 2).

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

Reservations>Profiles>Options>Merge

Miscellaneous>Profile Merge

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

When a profile merge is completed in ORS for two profiles with AR Accounts, the profiles will be downloaded and the same rules must be met, as in PMS, in order to complete the merge.
