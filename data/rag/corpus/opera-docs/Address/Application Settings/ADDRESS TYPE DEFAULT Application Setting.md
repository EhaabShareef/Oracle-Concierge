# ADDRESS TYPE DEFAULT Application Setting

**Topic**: Address
**Category**: Application Settings
**Source**: Address\Application Settings\ADDRESS TYPE DEFAULT Application Setting.md
**Generated**: 2025-10-09T10:55:13.795Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Address

---

## Documentation Content

# ADDRESS TYPE DEFAULT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/address_type_default_param.htm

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
ADDRESS TYPE DEFAULT Application Setting

Group.  PROFILES

Type.  Setting

Application.

PMS

S&C

ORS

Description. Address Type logic for Individual and Contact Profiles.

Internal Name. ADDRESS_TYPE_DEFAULT

Property Determination. If Primary is selected (Primary is the default), the address marked as the Primary address (see Addresses) for the profile will be used when creating and viewing individual and contact profiles. If Default is selected, the Profiles>Contact Address Type application setting becomes available. This application setting can be used to specify a default address type that is to show on the Contact Profile screen (CON_MAIN), on the Contact Search screen (CON_FIND), and on the Profile Search screen (PRSRC00) when Contact is selected in the View By filter. The contact address type address will also be used by default when an address is added to a new contact profile, and the contact address type address will be available by default when an address is included in the merge fields resulting from a data extraction (see Data Extraction).

If no address type is selected for the Contact Address Type setting, the address marked as the Primary address is assumed.

The Profiles>Individual Address Type application setting is available regardless of the Profiles>Address Type Default setting. When Profiles>Address Type Default is set to Default or null, the Individual Address Type application setting can be used to specify a default address type that is to show on the individual Profile screen (PROFILE), on the Profile Search screen (PRSRC_00) and on the Profile Search screen (PRSRC00) when Individual or View All is selected in the View By filter. The individual address type address will also be used by default when an address is added to a new individual profile. When the Profiles>Address Type Default setting is set to Default, the individual address type address will be available by default when an address is included in the merge fields resulting from a data extraction (see Data Extraction).

If no address type is selected for the Individual Address Type setting, the address marked as the Primary address is assumed.

Activation / Inactivation Rules. 

<none>

Available Values.

Primary (default)

Default

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles>Contact Address Type

Profiles>Individual Address Type

Affected Areas

Menus / Screens / Fields.

Contact Profile screen

Contact Search screen

Profile Search screen

Profile screen

Data Extraction

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
