# ID DOCUMENT SCANNER TIMEOUT Application Setting

**Topic**: Id Document
**Category**: Application Settings
**Source**: Id Document\Application Settings\ID DOCUMENT SCANNER TIMEOUT Application Setting.md
**Generated**: 2025-10-09T10:55:20.508Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Id Document

---

## Documentation Content

# ID DOCUMENT SCANNER TIMEOUT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/id_document_scanner_timeout_param.htm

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
ID DOCUMENT SCANNER TIMEOUT Application Setting

Group.  PROFILES

Type.  Setting

Application.

PMS

S&C

ORS

OVOS

Description. Once a scan for a guest profile has been initiated, this is the defined time period in seconds in which OPERA gives the scan device to return a response. If a response is not received within the time specified, the focus is returned back to the OPERA application.

Internal Name. ID_DOCUMENT_SCANNER_TIMEOUT

Property Determination. The default is 30 seconds. This value would not normally need to be changed unless otherwise determined by the ID Document scanning vendor.

Activation / Inactivation Rules. 

<none>

Available Values.

Enter a number for the number of seconds. Default for this field is 30 seconds.

Add On Licenses/Country Specifics.

Available when the OPP_IDS ID Document Scanning add-on license is active.

Other Application Settings.

Works along with the Profiles > ID Document Scanning Vendor and Profiles > ID Document Stored Image Type application settings.

Affected Areas

Menus / Screens / Fields.

New Reservation > Profiles > Individual > Scan button

Update Reservation > Profiles > Individual > Scan button

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
