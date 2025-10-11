# CONTACT ADDRESS TYPE Application Setting

**Topic**: Contact
**Category**: Application Settings
**Source**: Contact\Application Settings\CONTACT ADDRESS TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:17.016Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Contact

---

## Documentation Content

# CONTACT ADDRESS TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/contact_address_type_param.htm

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
CONTACT ADDRESS TYPE Application Setting

Group.  PROFILES

Type.  Setting

Application.

PMS

S&C

ORS

Description. Default Address Type for Contact Profiles

Internal Name.  CONTACT_ADDRESS_TYPE

Property Determination. If Primary is selected for the Profiles>Address Type Default (Primary is the default), the address marked as the Primary address (see Addresses) for the profile will be used when creating and viewing individual and contact profiles. If Default is selected, the Profiles > Contact Address Type application setting becomes available. This application setting may be used to specify a default address type that is to show on the Contact Profile screen (CON_MAIN), on the Contact Search screen (CON_FIND), and on the Profile Search screen (PRSRC00) when Contact is selected in the View By filter. The contact address type address will also be used by default when an address is added to a new contact profile, and the contact address type address will be available by default when an address is included in the merge fields resulting from a data extraction (see Data Extraction).

If no address type is selected for the Contact Address Type setting, the address marked as the Primary address is assumed.

Activation / Inactivation Rules. 

<none>

Available Values.

All active address types, except for the PROTECTED address type.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles > Address Type Default

Affected Areas

Menus / Screens / Fields.

Contact Profile screen

Contact Profile Search screen

Data Extraction

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
