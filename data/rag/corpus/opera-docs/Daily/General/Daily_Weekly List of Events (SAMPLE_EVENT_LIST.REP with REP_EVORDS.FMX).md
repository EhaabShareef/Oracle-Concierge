# Daily Weekly List of Events (SAMPLE EVENT LIST.REP with REP EVORDS.FMX)

**Topic**: Daily
**Category**: General
**Source**: Daily\General\Daily_Weekly List of Events (SAMPLE_EVENT_LIST.REP with REP_EVORDS.FMX).md
**Generated**: 2025-10-09T10:55:17.647Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Daily

---

## Documentation Content

# Daily/Weekly List of Events (SAMPLE_EVENT_LIST.REP with REP_EVORDS.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sample_event_list_help.htm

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
Daily/Weekly List of Events (SAMPLE_EVENT_LIST.REP with REP_EVORDS.FMX)

This is a line report that is extremely useful as a daily or weekly communication tool to all departments in the hotel about upcoming catering events, the location where they are being held, i.e., the function space, number of attendees, set-up style, etc. The report is sorted and grouped by date, and then within each date the booked events are printed in start time order.

Note: This report requires that the user be granted the EVENT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.

This is a customizable report.
Selection Criteria

Account. Select an account to print only events linked to that account.

Contact. Select a contact to print only events linked to the contact.

Business Block. Select a Business Block to print only events linked to that business block.

Note: When selecting a Master Block ID in the Bus.Block filter, OPERA will also include the Sub Block IDs linked to that Master. The report will then print all Events linked to the Master and its Sub Blocks. If a Sub Block ID is selected, only Events linked to that Sub Block will be printed.

Date Range. Select the date range of the events that should be included in the report.

Event Status. Select the status of the events that should be included in the report.

Event Type. Select the event types of the events that should be included in the report.

Function Space. Select a function space to print only events booked in that space.

Event w/o Space Assignment only. If this flag is checked only events that fit the other filter criteria that do not have a function space attached to them will print. Also, when this flag is selected, the Function Space filter will become inaccessible along with any values selected in that filter.

Print Alternate Events. When checked, alternate events will be included in the report.

Report Type - Daily/Weekly. When DAILY is selected a page break per day will occur. On WEEKLY the report will print continuously for the span of the selected date range.
Report Data

The report will print one line per event, grouped in date order and sorted in time order. The data shown for each event includes: event description, event start and end times, doorcard, assigned function space, account name, number of attendees and the set-up style.

Account information is displayed according to the following profile type hierarchy:

If a Company profile is attached to the business block, the Company profile name displays.
If a Company profile is not attached to the business block but a Travel Agent is attached, the Travel Agent profile name displays.
If neither a Company profile nor a Travel Agent profile is attached to the business block, and a Source profile is attached, the Source profile name displays.
