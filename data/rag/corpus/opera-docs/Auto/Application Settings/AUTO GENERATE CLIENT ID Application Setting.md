# AUTO GENERATE CLIENT ID Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO GENERATE CLIENT ID Application Setting.md
**Generated**: 2025-10-09T10:55:14.566Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO GENERATE CLIENT ID Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_generate_client_id_param.htm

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
AUTO GENERATE CLIENT ID Application Setting

Group.  PROFILES

Type.  Parameter

Application.  PMS

                     S&C

                     ORS/OCIS (Global)

Description.  Automatically generates ID for OPERA profile if the ID is empty. This ID is Client ID for Individual/Group, Corporate ID for Company, IATA for Travel Agent /Source. A dependent application setting "GENERATE ID FOR PROFILE TYPES" will indicate the Profile types for which the ID will be generated.

Property Determination. Does the property want to generate unique ID numbers for Individual Profiles?

Activation / Inactivation Rules. 

Available when the OCIS (OPI_<version number>) license is active.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles > Generate ID for Profile Type application setting.

Affected Areas

Menus / Screens / Fields.

Profiles > Individual > Edit > Client ID field will be filled with unique Number

 

User Configuration > Users > New

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

This parameter will only be seen when logged into to OCIS when the OCIS license is active. The Auto generation of Member number is only valid for the central managed primary membership where if the parameter is enabled, an additional button on the form is enabled of sequence where this is created.

AUTO_GENERATE_CLIENT_ID

AUTO_GENERATE_ID_TYPES

INDIVIDUAL

GROUP

SOURCE

TRAVEL AGENT

COMPANY

Y

C,G,S

NULL

YES

IATA:N YES/IATA:YES NULL

NULL

YES

Y

NONE

YES

NULL

NULL

NULL

NULL

Y

T

NULL

NULL

NULL

YES

NULL

Y

D

YES

NULL

NULL

NULL

NULL

N

NULL

NULL

NULL

NULL

NULL

NULL
