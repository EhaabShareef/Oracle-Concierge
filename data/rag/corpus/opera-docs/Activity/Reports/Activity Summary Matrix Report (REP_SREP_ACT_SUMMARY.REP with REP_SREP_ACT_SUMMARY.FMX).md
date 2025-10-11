# Activity Summary Matrix Report (REP SREP ACT SUMMARY.REP with REP SREP ACT SUMMARY.FMX)

**Topic**: Activity
**Category**: Reports
**Source**: Activity\Reports\Activity Summary Matrix Report (REP_SREP_ACT_SUMMARY.REP with REP_SREP_ACT_SUMMARY.FMX).md
**Generated**: 2025-10-09T10:55:13.738Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Activity

---

## Documentation Content

# Activity Summary Matrix Report (REP_SREP_ACT_SUMMARY.REP with REP_SREP_ACT_SUMMARY.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_srep_act_summary_help.htm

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
Activity Summary Matrix Report (REP_SREP_ACT_SUMMARY.REP with REP_SREP_ACT_SUMMARY.FMX)

The Activity Summary Matrix Report is a Matrix-style report that summarizes S&C Activities by type and owner. This report prints a summary of all activities for a selected date range by type, and can be printed for activities based on their completion status or for all activities.

Note: This report requires that the user be granted the ACTIVITY PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Available when either the OPP_MHT2 or OPS_MHT2 license is active. Choose the property for which the report should be printed.

Activity Date Ranges From/To. Filter this report by select an activity To and From date range for this report.

Note: When the Activity>Use Time Zones for Activities application parameter is set to Y, date and time information related to activities is converted to the logged-in user's time zone; if no time zone is specified for the logged-in user, the logged-in property time zone is assumed; if the logged-in property does not have a time zone assigned, the database time zone is assumed. See Activity Time Zones for details.

Owner. Select the Owner or multiple Owners for which this report should print.

Activity Purpose. This field accepts free-form text as well as wildcards. Here it may be useful to enter a keyword that can span different activity types. For example, the keyword Followup can be entered in the Purpose field of a specific activity regardless if that activity type is a phone call, meeting, appointment or to do.

Activity Types. Use this option to select one, multiple or all available activity types (up to 14) to print on this report. This LOV is limited to a selection of 14.  If more than 14 Activity Types are selected, the additional selections will be ignored.

Complete Yes/No/Both. Select include or exclude activities that are either completed, not completed or both.
Report Data

The report prints in the following order; Owner Code, Sales Manager, and all selected Activity types. The final column will contain totals for all the selected activities for each sales rep. The final row if the matrix will contain totals for each selected activity type and a grand total of all activities by owner in the last column.
