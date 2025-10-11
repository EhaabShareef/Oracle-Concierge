# File Download

**Topic**: File Download
**Category**: Data Exchange
**Source**: File Download\Data Exchange\File Download.md
**Generated**: 2025-10-09T10:55:19.417Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: File Download

---

## Documentation Content

# File Download

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/file_download_1.htm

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
File Download

The File Download menu option is used to generate and then download a file. The registry setting FORMS90 OUTPUT is added on the Application Server during installation. You can then select Miscellaneous>File Download from the User menu to download export files from this file server.

Note: In S&C and SFA, the File Download option is available from the Miscellaneous menu independent of the license code OPP_EXP being active.
File Download Screen

File Name. Actual name of the file that will be downloaded.

Folder. Location of where the file is located and will be downloaded from.

The actual file location will be defined by the value that is entered in the \ORACLE\FORMS90_OUTPUT Windows Registry variable.

Note: The given export file path should exist on the Application Server as a physical path, and not a mapped drive.

Therefore, in the following example

\\NT10365\TEMP

\\NT10365 would be the application server and \TEMP would be a physical path on the Application Server.
Search Criteria

File Name. Type the name of the file you are looking and select the Search button.

See Also

Export Files
Export Files Troubleshooting
