# DEFAULT OWNER Application Setting

**Topic**: Defaults
**Category**: Application Settings
**Source**: Defaults\Application Settings\DEFAULT OWNER Application Setting.md
**Generated**: 2025-10-09T10:55:17.946Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Defaults

---

## Documentation Content

# DEFAULT OWNER Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/default_owner_param.htm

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
DEFAULT OWNER Application Setting

Group.  GENERAL

Type.  Setting

Application.

PMS

S&C

ORS

OXI/OXI_HUB

Description. Default owner initials for users without owner code, or for externally created records.

Internal Name. DEFAULT_OWNER

Property Determination. In ASP mode, Supervisor (owner initials ALL) is not available as a "record owning" entity throughout all properties in the ASP system. The property default owner set by this application setting will be used if the current user does not have owner initials or if the record is created via API (e.g., by an external system).

This default owner will take the place of owner initials ALL that are defaulted in non-ASP mode. Even if OWNER functionality is inactive and the owner fields are not visible on the UI, the owner records are created with the default owner as defined in the application setting. If the application setting is not defined, owner initials will not be defaulted and will have to be selected on record creation in S&C and in PMS when logged in with a user without owner initials. When receiving records from external systems  and no default owner is set in OXI or in OPERA, the appropriate records will be created without owner association in OPERA. The same to records created via UI when OWNER functionality is inactive in PMS and/ or ORS.

Activation / Inactivation Rules. 

ASP Mode only

Available Values.

All Owners (sales managers) configured for the property.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Business Block and Quick Business Block

Profiles

Activities

Potentials

Business Block

Leads

Quick Events

FIT Contract

Campaigns

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

ALL is not available in OXI as a selection for the default profile owner or block owner for properties that are not in the same chain as the Supervisor. In ASP mode, the default owner is set per property via the General>Default Owner application setting. (This setting is available in ASP mode only.) The Block Owner/Profile Owner LOV has the same selections as the Default Owner LOV for the OPERA property. The default owner is used for all profiles/blocks without an owner code, or for externally created records.  When receiving records from an external system and no default owner is configured in OXI or in OPERA, the records will be created without an owner in OPERA.
