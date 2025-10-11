# DECOMPRESSION UTILITY Application Setting

**Topic**: Decompression Utility
**Category**: Application Settings
**Source**: Decompression Utility\Application Settings\DECOMPRESSION UTILITY Application Setting.md
**Generated**: 2025-10-09T10:55:17.827Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Decompression Utility

---

## Documentation Content

# DECOMPRESSION UTILITY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/export_unzipprogram_param_1.htm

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
DECOMPRESSION UTILITY Application Setting

Group.  GENERAL

Type.  Setting

Application.  PMS

                     S&C

Description.  Name of program used to decompress files (e.g., UNZIP).

Internal Name. EXPORT_UNZIPPROGRAM

Property Determination. Associated unzip program to be used to uncompress zipped files imported into OPERA and generated in OPERA.  Night Audit reports in OPERA and bookings imported from a Delphi Interface are examples.

The Oracle freeware  unzip utility UNZIP (unzip.exe) may be specified here.  This utility, along with the Oracle freeware ZIP utility (zip.exe), are provided in the Oracle bin directory on the application server. Files compressed using ZIP may be uncompressed using UNZIP.

Note: OPERA does not recommend the usage of PKZIP/PKUNZIP as these utilities do not work in a 64 bit environment. Utilities that can be used are ZIP/UNZIP or PKZIPC/PKUNZIPC.

Activation / Inactivation Rules. 

<none>

Available Values.

UNZIP (Default)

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
