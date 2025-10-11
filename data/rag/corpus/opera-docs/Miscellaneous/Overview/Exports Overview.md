# Exports Overview

**Topic**: Miscellaneous
**Category**: Overview
**Source**: Miscellaneous\Overview\Exports Overview.md
**Generated**: 2025-10-09T10:55:22.182Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Miscellaneous

---

## Documentation Content

# Exports Overview

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/exports_overview.htm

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
Exports Overview

Note: When the OPR<version Number>ORS license code is active, three option buttons appear on the Application Settings screen that affect what Group Functions, Parameters, and Settings will be available.

- The Global option button displays Group Functions/Parameters/Settings that will affect all properties located in all CROs in the ORS database.
- The CRO option button displays Group Functions/Parameters/Settings that will affect all properties located in the CRO selected from the CRO LOV.  
- The Property option button displays Group Functions/Parameters/Settings that are available on the property level and will only affect the property selected in the Property LOV.

Note: The Exports group will only be available when the Configuration > License Codes > PMS > Add-on License > OPP_EXP add-on license is activated.
Functions

<none>
Parameters

COUNTRY EXPORTS - Use Country Specific Exports.
EXPORT ZIP IN NA - Zip Export Files in Night Audit.
MULTI PROPERTY EXPORT VISA - Ability to create Multi Property Export VISA.Settings

EXPORT CHARACTER SET - Character Set used to write the export files.
EXPORT UNZIPPROGRAM - Unzip program name to UNZIP the files.
EXPORT ZIPPROGRAM - Zip Program Name.
HTTP/SFTP FILE TRANSMISSION ATTEMPTS - Number of attempts to transmit export files with HTTP/SFTP configuration.
SFTP CONNECT TIMEOUT - SFTP connect timeout, in milliseconds. When set to NULL the default value of 30.000 (= 30 seconds) is used.
SFTP SOCKET SEND BUFFER SIZE - Send buffer size, in bytes, for the TCP socket used for SFTP transfer. Default is NULL meaning that the operating system setting of the database server is used.
