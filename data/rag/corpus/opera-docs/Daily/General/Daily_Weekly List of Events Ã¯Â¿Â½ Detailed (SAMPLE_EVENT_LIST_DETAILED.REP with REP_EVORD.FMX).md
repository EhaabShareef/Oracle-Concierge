# Daily Weekly List of Events Ã¯Â¿Â½ Detailed (SAMPLE EVENT LIST DETAILED.REP with REP EVORD.FMX)

**Topic**: Daily
**Category**: General
**Source**: Daily\General\Daily_Weekly List of Events Ã¯Â¿Â½ Detailed (SAMPLE_EVENT_LIST_DETAILED.REP with REP_EVORD.FMX).md
**Generated**: 2025-10-09T10:55:17.651Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Daily

---

## Documentation Content

# Daily/Weekly List of Events Ã¯Â¿Â½ Detailed (SAMPLE_EVENT_LIST_DETAILED.REP with REP_EVORD.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sample_event_list_detailed_help.htm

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
Daily/Weekly List of Events ï¿½ Detailed (SAMPLE_EVENT_LIST_DETAILED.REP with REP_EVORD.FMX)

This is a line report that is extremely useful as a daily or weekly communication tool to all departments in the hotel about upcoming catering events, the location where they are being held i.e., the function space, number of attendees, set-up style, etc. It is somewhat more detailed than its sister report ‘Daily/Weekly List of Events – Simple'. In addition to the basic event details, this report also prints items from the booking level like the responsible managers, booking and catering status as well as event status. Event notes can optionally be printed, and the report indicates if there are sleeping rooms associated with the catering events or not. The report is sorted and grouped first by the event date and then within each date sorted by business bock name, followed by event start time.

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

Print Event Notes ?. If checked, event notes will print underneath the Doorcard field on the report.

Print Alternate Events. When checked, alternate events will be included in the report.

Report Type - Daily/Weekly. When DAILY is selected a page break per day will occur. On WEEKLY the report will print continuously for the span of the selected date range.
Report Data

The report will print in booking ID order within each date. The primary company name, primary contact name, booking name, booking status, catering status, rooms owner, catering owner, booking ID will print on the booking group level as well as an indication if any sleeping rooms are also part of the booking and there are, how many.

Underneath the booking information the events attached to the booking for the appropriate date are listed in start time order. Information that is printed for each event includes event description, event ID, event status, event start and end time, doorcard, assigned function space, number of attendees and the set-up style for the function space.

If event notes are attached to any event and the Print Event Notes flag has been checked on the report filter form, these event notes will print underneath the Doorcard field of each event.
