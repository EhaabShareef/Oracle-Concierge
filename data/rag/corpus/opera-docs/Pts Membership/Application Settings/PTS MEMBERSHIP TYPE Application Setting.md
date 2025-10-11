# PTS MEMBERSHIP TYPE Application Setting

**Topic**: Pts Membership
**Category**: Application Settings
**Source**: Pts Membership\Application Settings\PTS MEMBERSHIP TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:24.920Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Pts Membership

---

## Documentation Content

# PTS MEMBERSHIP TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/pts_membership_type_param.htm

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
PTS MEMBERSHIP TYPE Application Setting

Group.  Comp Accounting

Type.  Setting

Application. 

PMS

ORS (Global)

Description.  Default Membership Type for PTS

Internal Name. PTS_MEMBERSHIP_TYPE

Property Determination. This is the default membership type that is used to determine what the membership type is that indicates the PTS membership card exists on a profile.

Activation / Inactivation Rules. 

<none>

Available Values.

All active Membership Types.

Add On Licenses/Country Specifics.

OPP_GCA Comp Accounting

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

This application setting is only available in ORS when the OPR_<version number> OPERA Reservation System license is active and the General>OPR_CM (hidden) application parameter is set to Y.

When this application setting is activated globally in ORS, all of the properties that are part of the ORS system will have to use the same Membership Type Code for this setting and in OPERA. If different membership type codes are used in different PMS systems that are part of the ORS system, then the membership types will need to be setup for conversion.
