# Error Log

**Topic**: Error Log
**Category**: General
**Source**: Error Log\General\Error Log.md
**Generated**: 2025-10-09T10:55:18.913Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Error Log

---

## Documentation Content

# Error Log

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/error_log.htm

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
Error Log

OPERA provides an error reporting method to advise of bookings that were not processed. If the HR and DR files cannot be imported, the user receives a message '<import path name>Unsuccessful. Please check error log in the error log files directories.'

D:\IMPORT\WEBIN\OPERA1\FDH1\ERR (error log)

and

D:\IMPORT\WEBIN\OPERA1\FDH1\READ (successfully read)

will have already been set up as sub directories of the Import directory by your system administrator.

Select the Errors button on the External Interface screen to open the Error screen where all unsuccessful transmissions are displayed by filename, date, and time.

Double-clicking on the Error Text field will display a detailed explanation of why the file was unsuccessfully imported.

The Sales & Catering error text for the DR file includes the block name so that identifying the block in OPERA is easily found. When Sales & Catering sends the market/source code as spaces or blank, OPERA extracts the market/source code called 'Blank'. If there is no such mapping set up, the file is not imported, and an associated error appears in the error log.

Note: OPERA does not accept Pseudo Room types for import from Sales & Catering in the DR file. These records are rejected by OPERA and an associated error appears in the error log.

See Also

Export Files Troubleshooting
