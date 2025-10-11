# ID Document Scanning Configuration

**Topic**: Id Document
**Category**: Configuration
**Source**: Id Document\Configuration\ID Document Scanning Configuration.md
**Generated**: 2025-10-09T10:55:20.513Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Id Document

---

## Documentation Content

# ID Document Scanning Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/id_document_scanning_configuration.htm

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
ID Document Scanning Configuration

Available when the OPP_IDS ID Document Scanning add-on license is active, select the Configuration>Profiles>ID Document Scanning menu option to configure the vendor that the property will be using with OPERA for the scanning and to enter the .JAR filename to be used for the vendor.
ID Document Scanning Configuration

Vendor Name. Name of the Vendor Identification Code.

JAR Filename. Name of the Vendor Interface JAR file containing the scanner code being used.
Adding or Editing Scanner Setup

Vendor Name. Name of the Vendor Identification Code. This is a free-text manual entry field.

JAR Filename. Name of the Vendor Interface JAR file containing the scanner code being used. This is a free-text manual entry field.

Scan Function. Select the scanning function required:

Standard - Scan is from the Profile screen for License and Passport types only, no fields are overwritten, and only one scan attachment can exist for the profile.
Advanced - Scan is from the Profile, Reservation, or Check In screens for License, Passport, VISA, and ID types, fields can be overwritten, and multiple scan attachments can exist for the profile.
Active. Select the check box to make the ID Document Vendor and .JAR file active in OPERA.

Note: If the Vendor previously had been configured, the fields on the Scanner Setup can be manually entered with the following Vendor Name and JAR Filename for the corresponding Vendor as seen below.

'3M'
Vendor Name='MMM'
Vendor JAR Filename='MMMScanner.jar'

'TTI'
Vendor Name ='TTI'
Vendor JAR Filename='TTIScanner.jar'

'ADRIASCAN'
Vendor Name='AdriaScan'
Vendor JAR Filename='AdriaScanScanner.jar'

'SAMSOTECH'
Vendor Name='Samsotech'
Vendor JAR Filename='SamsotechScanner.jar'

'ICMOBIL'
Vendor Name='ICMobil'
Vendor JAR Filename='ICMobilScanner.jar'

For more information about the vendor certification, contact your Regional Representative.

Show Me

 ID Document Scanning Configuration

See Also

ID Document Scanning
