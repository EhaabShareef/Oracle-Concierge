# REMOVE DIACRITICS Application Setting

**Topic**: Remove Diacritics
**Category**: Application Settings
**Source**: Remove Diacritics\Application Settings\REMOVE DIACRITICS Application Setting.md
**Generated**: 2025-10-09T10:55:25.554Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Remove Diacritics

---

## Documentation Content

# REMOVE DIACRITICS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/remove_diacritics_param.htm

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
REMOVE DIACRITICS Application Setting

Group.  PROFILES

Type.  Setting

Application.

OPMS

S&C

ORS

OCIS

SFA

Description. For Address Doctor. This setting allows elimination of diacritical characters such as umlaut and replacing them with the proper equivalent without diacritical marks. This option works only with Latin alphabets.

Internal Name. REMOVE_DIACRITICS

Property Determination.  When the preferred language setting for Address Doctor is PFL_LATIN_SCRIPT and diacritics like ï¿½,ï¿½, ï¿½, etc., are used in the address, they will be replaced by the English letter combination that represent them (ue, oe, ae, etc.) when this parameter is set to TRUE. The address will be rendered with diacritics when the parameter is set to FALSE.

For example, if this application setting is set to TRUE, a cleansed address for the city of Dï¿½sseldorf will be rendered as Duesseldorf.

Activation / Inactivation Rules. 

Available when OPP_ADDO  license is active, Profiles>Address Cleansing is set to Y, and Profiles>Address Cleansing System is set to ADDRESSDOCTOR.

Available Values.

TRUE (Apply functionality.)

FALSE (Default. Do not apply functionality.)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Address Doctor Setup screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
