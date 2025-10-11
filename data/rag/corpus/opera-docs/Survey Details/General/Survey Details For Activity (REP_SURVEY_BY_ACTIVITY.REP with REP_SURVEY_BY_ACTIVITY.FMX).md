# Survey Details For Activity (REP SURVEY BY ACTIVITY.REP with REP SURVEY BY ACTIVITY.FMX)

**Topic**: Survey Details
**Category**: General
**Source**: Survey Details\General\Survey Details For Activity (REP_SURVEY_BY_ACTIVITY.REP with REP_SURVEY_BY_ACTIVITY.FMX).md
**Generated**: 2025-10-09T10:55:27.731Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Survey Details

---

## Documentation Content

# Survey Details For Activity (REP_SURVEY_BY_ACTIVITY.REP with REP_SURVEY_BY_ACTIVITY.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_survey_by_activity_help.htm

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
Survey Details For Activity (REP_SURVEY_BY_ACTIVITY.REP with REP_SURVEY_BY_ACTIVITY.FMX)

This report prints the survey results that are linked to activities. To get a total picture of how services that the hotel provided were perceived by the client, the report can be filtered by business block or account. Alternatively, it is possible to filter on a specific question for a date range regardless of the business block or account.  This would paint a more concise picture of how certain areas of service (i.e., quality of Food & Beverage) were perceived by a multitude of clients during the specific time frame.

Note: This report requires that the user be granted the ACTIVITY PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Survey Date From/To. Use this option to filter the survey results by the linked Activity From and To Dates.

Property. Available when OPS_MHT2 license is active. Choose the property for which the data should be printed.

Account. Use this option to filter the survey results by specific accounts.

Business Block. Use this option to filter the survey results by specific business blocks.

Sales Manager. Use this option to filter the survey results by specific activity owners.

Survey. Use this option to filter the survey results by a specific survey template.

Question. Use this option to filter the survey results by a specific question.

Sort Order. Select an order in which to display this report using any of the search criteria. Available options for sorting are: Question, Arrival Date, Sales Manager, Block Name, Account Name, Survey and Property.
Report Data

The report is a list report that shows the property name, account name, business block name, arrival date, departure date, actual room nights, actual revenue and actual average rate calculated from the pick-up reservations of the business block. Then the question itself, the answer and the score that is associated with the answer will print.

Business block details will be omitted for those questions that are linked to accounts or contacts via activities or are only linked to an activity without any other links. The data is ordered in the sort order that has been specified on the report order form.

The last page of the report contains a summary of highest score, lowest score and average score for each of the questions contained in the report.
