# Spain Police Report (police report es with GEN1.FMX)

**Topic**: Spain Police
**Category**: Reports
**Source**: Spain Police\Reports\Spain Police Report (police_report_es with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:27.460Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Spain Police

---

## Documentation Content

# Spain Police Report (police_report_es with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/police_report_es_help.htm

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
Spain Police Report (police_report_es with GEN1.FMX)

The Spain Police Report (police_report_es) can be used to verify the ES_POLICE_EXPORT and ES_POLICE_EXPORT_DAY export information prior to creating the export and uploading it to the designated police website.  This report is available when the Exports > Country Exports application parameter is set to Y and the property's Country Mode = ES.

Prior to generating the export (manually or automatically during End of Day processing), this report can be used to verify that the export will contain guest information for all individual reservations that arrived on the date of the report, along with information for all their accompanying guests, and that all required fields are populated. The following conditions determine which reservation/guest information is to be included in the report:

The report will consider reservations having a Reservation Status equal to CHECKED IN or CHECKED OUT with an arrival date equal to the report date.
The reservation must belong to a guest having profile type 'D' (individual).
The guest must be 16 years old or older.  (The report also includes guests whose Date of Birth is null when the Incomplete Only check box is selected.)
All Accompanying quests who are 16 years old or older. (The report also includes guests whose Date of Birth is null when the Incomplete Only check box is selected.)
The report will not consider reservations having a pseudo-room (e.g., a PM Room) Room Category.
When the Incomplete Only check box is selected, the report lists only those reservations where the fields required for the export are missing.

The report filters show the Hotel Code (HOTELCODE) that will be used in the export file name. The Hotel Code is configured in the Export Definitions section of the Export File Details screen. See ES_POLICE_EXPORT and ES_POLICE_EXPORT_DAY for details.

Note: Because the Hotel Code is configured for each individual export, there may be more than one code configured. The report will use the HOTELCODE configured for the ES_POLICE_EXPORT (the export configured to run during the End of Day procedures).
Selection Criteria

Date. Enter the date to run the report. The report will include reservations/guests which have an arrival date equal to the date selected. The default is the current date.

Incomplete Only. Select this check box to list only those reservations where fields required for the export are missing.
Report Output
