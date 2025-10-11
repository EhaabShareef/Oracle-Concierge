# Membership Count (oismemcnt with ORSMEM1.FMX)

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Count (oismemcnt with ORSMEM1.FMX).md
**Generated**: 2025-10-09T10:55:21.776Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Count (oismemcnt with ORSMEM1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oismemcnt_help.htm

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
Membership Count (oismemcnt with ORSMEM1.FMX)

The Membership Count report displays the number of members having Primary Memberships who joined, or were already members, within a date range. You can also view members who stayed within a date range. This report can be used to determine how many members have joined and taken advantage of their membership.

There are several sections in the report containing the Count of Members as ofï¿½.

Count of Members as of - The first section displays the Membership Levels and the count (number) of members who joined that Level  prior to the beginning date of the Report Date range, prior to the end date of the Report Date range, and between the beginning and ending date of the Report Date range.
The Rank column for the Count of members is based on the before end date column. Rank is the position, in ascending order, based on the number (or count) of members who joined that level. The higher number of members (i.e. 150) would rank 1, the second highest (i.e. 135) would rank 2, and so on. In your report you may notice certain rank numbers missing or duplicated; for example, there may be two membership levels with 37 members having the rank of 1. Rank 2 may be omitted and the next rank is Rank 3 with 34 members.
Count of Members in Membership Level - The second section displays the number of members who joined a Membership Level  prior to the ending date of the Report Date range.
Count of Members and Rank with Status - The third section of the report displays the total number of members who joined between the beginning and ending date range and their status and rank.
Status refers to the Status Codes which can be attached to the Primary membership.  These are configured under Configuration>Profiles>Membership>Status Codes. The report's default status codes are sequence 1-3.  The status codes you generally want to report on should be configured as sequence 1, 2, or 3.  If you need to report on other Status Codes, you can select the filter of Membership Status and select any other three sequence numbers to report on. Each Status is also ranked.  
Selection Criteria

Report Date. Enter the beginning and end dates for the memberships you want to view.
Filter

Country. Select the drop down list to select the country of the memberships you want to view, or leave the default of ALL.

State. Select the drop down list to select the state (of a country), or leave the default of ALL.

Membership Level. Select the drop down list to select the Membership Level whose numbers you want to count, or leave the default of ALL.

Membership Status. Select the drop down list to select the Membership Status whose numbers you want to count, or leave the default of ALL.

Enrollment Group. Select the drop down list to select the Enrollment Group whose numbers you want to count, or leave the default of ALL.

Enrollment Code. Select the drop down list to select the Enrollment Code whose numbers you want to count, or leave the default of ALL.

Stayed. Select if you want to filter the members by those who have stayed.

Inactive Member. Select "Yes" to include inactive and active memberships in the report. Select "No" to include only active memberships.
Group by

Country. The report will be grouped according to the country you selected on the Country drop down list.

Enrollment Code. The report will be grouped according to the enrollment code you selected on the Enrollment code drop down list.

Membership Level. The report will be grouped according to the Membership Level you selected on the Membership Level drop down list.
