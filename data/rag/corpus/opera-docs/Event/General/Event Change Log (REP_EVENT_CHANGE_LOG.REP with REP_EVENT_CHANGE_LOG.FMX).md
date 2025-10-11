# Event Change Log (REP EVENT CHANGE LOG.REP with REP EVENT CHANGE LOG.FMX)

**Topic**: Event
**Category**: General
**Source**: Event\General\Event Change Log (REP_EVENT_CHANGE_LOG.REP with REP_EVENT_CHANGE_LOG.FMX).md
**Generated**: 2025-10-09T10:55:18.952Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Event

---

## Documentation Content

# Event Change Log (REP_EVENT_CHANGE_LOG.REP with REP_EVENT_CHANGE_LOG.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_event_change_log_help.htm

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
Event Change Log (REP_EVENT_CHANGE_LOG.REP with REP_EVENT_CHANGE_LOG.FMX)

This report will display revenue and status changes that apply to events in the selected date range. These changes are recorded on a per change-day basis and split into catering revenue types.

The report can function as an overview of the movements that have happened to a specific event or the events of a specific booking or in a certain date range. It can also act as an audit report for the event change logs for investigation, which details make up the catering production reports (for example, the Catering Pace report).

The information that is listed on this report can also be seen online from the Production Changes button on the event options area.

Note: This report requires that the user be granted the EVENT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Available when the OPS_MHT2 license is active; choose the property for which the report should be printed.

Change Date Range (Start Date/End Date). Specifies for which date range the recorded event production changes should be printed.

Business Block. Select one or several specific business blocks.

Event. Select of specific events to be included in the report.

Room Manager. Will print only changes for events whose booking rooms manager field is filled with the selected initials. This would not necessarily be the person who made the changes.

Catering Manager. Will print only changes for events whose booking catering manager field is filled with the selected initials. This would not necessarily be the person who made the changes.
Report Data

The report is sorted in business block order and within the business block by event. The changes for each event are then recorded in change date order.

On the booking level, the information that prints includes the business block name, id, account name, arrival and departure dates, rooms manager, catering manager and the total catering revenue at the time of printing the report and number of attendees (as entered on the business block level).

Per event, the report will print the business block name as the event name, the event date, event ID, the event revenue as at time of printing the report and event attendees.

For each event the changes section includes the following columns: Revenue Type Indication – if status was changed this column will show ‘Status Change’ instead of a revenue type – the date the change was made, the amount of revenue that was added or deducted, the event status, the prior status of the event and the event type.

A summary section after each event shows the total revenue changes per revenue type within the change date range.
