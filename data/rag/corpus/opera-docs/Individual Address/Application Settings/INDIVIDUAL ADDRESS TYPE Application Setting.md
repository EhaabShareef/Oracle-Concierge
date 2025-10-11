# INDIVIDUAL ADDRESS TYPE Application Setting

**Topic**: Individual Address
**Category**: Application Settings
**Source**: Individual Address\Application Settings\INDIVIDUAL ADDRESS TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:20.747Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Individual Address

---

## Documentation Content

# INDIVIDUAL ADDRESS TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/individual_address_type_param.htm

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
INDIVIDUAL ADDRESS TYPE Application Setting

Group.  Profiles

Type.  Setting

Application.  PMS

                     S&C
                     ORS (Global)

Description.  Default Address Type for an Individual Guest Profile.

Internal Name. INDIVIDUAL_ADDRESS_TYPE

Property Determination. When the Profiles>Default Address Type application setting is set to Default or null, the Individual Address Type application setting may be used to specify a default address type that is to show on the individual Profile screen (PROFILE), on the Profile Search screen (PRSRC_00),  and on the Profile Search screen (PRSRC00) when Individual or View All is selected in the View By filter. The individual address type address will also be used by default when an address is added to a new individual profile. When the Profiles>Default Address Type application setting is set to Default, the individual address type address will be available by default when an address is included in the merge fields resulting from a data extraction (see Data Extraction).

If no address type is selected for the Individual Address Type setting, the address marked as the Primary address is assumed.

Activation / Inactivation Rules. 

<none>

Available Values.

All active address types, except for the PROTECTED address type.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles>Default Address Type

Profiles>Contact Address Type

Affected Areas

Menus / Screens / Fields.

Profile screen

Profile Search screen

Data Extraction

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
