# PURGE DAYS Application Setting

**Topic**: Purge
**Category**: Application Settings
**Source**: Purge\Application Settings\PURGE DAYS Application Setting.md
**Generated**: 2025-10-09T10:55:24.969Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Purge

---

## Documentation Content

# PURGE DAYS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/inactive_days_for_guest_purge_param.htm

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
PURGE DAYS Application Setting

Group.  PROFILES

Type.  Setting

Application.  PMS

                     ORS (Global)

Description. Number of days a guest profile should have had no activity before being eligible to be purged.

Internal Name. INACTIVE_DAYS_FOR_GUEST_PURGE

Property Determination. This setting can be set to any number of days between 90 and 3650. The OPERA Data Purge Routine purges individual profiles that meet the number of days with no activity criterion established by this setting, as well as other criteria as specified below.

Activity is defined as any update to the profile (the update date is changed in the NAME table).

Other factors control profile purging as well as inactivity. These include:

Cannot purge profile other than Individual.
Cannot purge a Contact.
Cannot purge if History flag is checked.
Cannot purge if AR Account attached to profile.
Cannot purge if Profile attached to open invoice in AR.
Cannot purge if Profile associated with an invoice in a AR account.
Cannot purge if Profile has relationships to other profiles.
Cannot purge if Profile has an outstanding balance.
Cannot purge if Reservation is active.
Cannot purge if Profile has future reservations.
Cannot purge if Profile has outstanding commissions.
Cannot purge if Profile attached to an Owner Contract.
Cannot purge if Profile attached to a Owner Account.
Cannot purge if Profile attached to a Reserve Account.
Cannot purge if Profile attached to a Revenue Pool.
The Purge Days application setting typically works in conjunction with the Purge Days for Incomplete Profiles application setting. You would set Purge Days to, say, 360 days, and Purge Days for Incomplete Profiles to a shorter interval, say, 90 days.

Activation / Inactivation Rules. 

<none>

Available Values.

Numbers between 90 and 3650. Default = 90.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles > Purge Days for Incomplete Profiles

Affected Areas

Menus / Screens / Fields.

Manual Profile Purge Routine utility (Utilities > Profile > Manual Profile Purge Routine; Opera Purge Routine Purge Profiles Procedure)

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

This setting will only be inserted once. All properties will share the same setting as profiles are not property specific.
