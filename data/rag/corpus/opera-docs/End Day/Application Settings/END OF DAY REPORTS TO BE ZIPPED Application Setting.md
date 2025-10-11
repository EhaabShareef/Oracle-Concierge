# END OF DAY REPORTS TO BE ZIPPED Application Setting

**Topic**: End Day
**Category**: Application Settings
**Source**: End Day\Application Settings\END OF DAY REPORTS TO BE ZIPPED Application Setting.md
**Generated**: 2025-10-09T10:55:18.764Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: End Day

---

## Documentation Content

# END OF DAY REPORTS TO BE ZIPPED Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/end_of_day_reports_to_be_zipped_param.htm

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
END OF DAY REPORTS TO BE ZIPPED Application Setting

Group.  END OF DAY

Type.  Parameter

Application.  PMS

Description.  With this parameter active, reports created during the End of Day will be compressed into .AUD files.

Internal Name. ZIP_END_OF_DAY_REPORTS

Property Determination. All end of day reports and procedure outputs that are prepared will be compressed to a ZIP file (with an .aud extension) and stored in a user-defined location (the default is D:\MICROS\Opera\Export\ <schema_name>\ <resort>\Audit). A separate folder, named for the date of the end of day run (e.g., 012206), holds the ZIP file for that end of day run.  Using the End of Day Reports feature, these ZIP files can be retrieved and the reports (individual PDF or data files) can be extracted and previewed or reprinted as needed.  To keep storage to a minimum, any extracted files are automatically re-ZIPed back into the .aud ZIP file when the next end of day sequence is run.

Activation / Inactivation Rules. 

This parameter is a global parameter, so if it activated or inactivated in one property, then it will be changed for all of the properties in the same schema.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

End of Day > End of Day Reports

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
