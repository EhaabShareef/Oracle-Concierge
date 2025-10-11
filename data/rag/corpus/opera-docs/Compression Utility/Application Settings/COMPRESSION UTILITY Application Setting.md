# COMPRESSION UTILITY Application Setting

**Topic**: Compression Utility
**Category**: Application Settings
**Source**: Compression Utility\Application Settings\COMPRESSION UTILITY Application Setting.md
**Generated**: 2025-10-09T10:55:16.637Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Compression Utility

---

## Documentation Content

# COMPRESSION UTILITY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/export_zipprogram_param_1.htm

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
COMPRESSION UTILITY Application Setting

Group.  GENERAL

Type.  Setting

Application.  PMS

                     S&C

Description. Name of program used to compress files (e.g., ZIP).

Internal Name. EXPORT_ZIPPROGRAM

Property Determination.  Associated zip program to be used to compress files such as Night Audit reports and OPERA export files.

The Oracle freeware  unzip utility UNZIP (unzip.exe) may be specified here.  This utility, along with the Oracle freeware ZIP utility (zip.exe), are provided in the Oracle bin directory on the application server. Files compressed using ZIP may be uncompressed using UNZIP.

Note: OPERA does not recommend the usage of PKZIP/PKUNZIP as these utilities do not work in a 64 bit environment. Utilities that can be used are ZIP/UNZIP or PKZIPC/PKUNZIPC.

Note: If export files are set up with a target zip file path and filename (in the Zip File Name field on the Export File Details screen) and the Compress Data check box is selected, when the export file is generated, the zip file gets created automatically.  If Compress Data is not checked, even if the file name and location are specified, the zip file will not be created. 

Activation / Inactivation Rules. 

<none>

Available Values.

ZIP (Default)

Add On Licenses/Country Specifics.

OPP_EMB or OPP_EXP

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
