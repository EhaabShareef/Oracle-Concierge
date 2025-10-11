# About S&C Attendee Management

**Topic**: S&C Attendee
**Category**: Overview
**Source**: S&C Attendee\Overview\About S&C Attendee Management.md
**Generated**: 2025-10-09T10:55:26.731Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: S&C Attendee

---

## Documentation Content

# About S&C Attendee Management

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/About_S&C_Attendee_Management.htm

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
About S&C Attendee Management

The Sales and Catering Attendee Management module helps hotels manage the details required for registering attendees for catering events. Attendee Management can operate as a self-contained module within OPERA, with information entered and viewed by the hotel staff, or it can be integrated with OPERA webservices. When integrated with OPERA webservices, a third-party may develop the front-end that communicates with OPERA. Through the interface, people outside the hotel (i.e. an external meeting planner or even attendees themselves) can enter the attendees’ requirements through links to OPERA, including names of attendees, dates of participation, whether or not attendees will be staying at the hotel, register attendees for specific events, and identify attendees’ dietary preferences.
Application Settings

The Attendee Management module is available when the application function Catering > Attendee Management is active (available when the application function Catering > Catering Events is active).
If a Day Delegate will be incurring expenses and a bill needs to be posted, it is necessary to create a reservation for the Day Delegate. This can be done by assigning a Pseudo Room Type for the reservation through the application setting Catering > Pseudo Room Type for Day Delegates.
Note: It is recommended that Day Delegate Reservations have a dedicated Pseudo Room Type that is only used for Day Delegates. The Pseudo Room Type specified for Day Delegate Reservations should not be the same room type used for Group Posting Masters. This dedicated Pseudo Room Type will prevent the Group PM from appearing as a Day Delegate in the Attendee Management functionality.

For events that require registration, the application parameter Catering > Attendee Registration Required can be selected to make all events require registration (Registration Required check box is automatically selected by default). Permissions

Blocks > Attendees Manage - Edit, Register, and Unregister Attendees.
Blocks > Attendees View - View-only access to the Attendee Management functionality.
Blocks > Day Delegates - Create and Delete Day Delegates.Main Features

Registration of attendees can be done for all or some of the events of a business block. In-house guests as well as Day Delegates (those not staying at the hotel) can be registered on an event-by-event basis.
An up-to-date date view of In-house and Day Delegates attendees is available on the block level.
Attendees can be accessed from each event and can be registered or unregistered on the event level.
Registration includes attendee name and Profile link.
Two SID Preference Groups "Events" and "Attendees" are available that can be configured and selected for the attendee's preference options. Events Preference Group includes different types of main course ingredients, such as Chicken, Fish, Pork, etc. Attendees Preference Group includes different dietary requirements, such as religious (i.e. Halal, Kosher) or health (i.e. Low Sodium, Wheatfree, Vegetarian).
On an event per event level, not only are event food preferences available, but table and seat allocation per attendee is also available.
A list of Day Delegates can be imported from an Excel spreadsheet.
Day Delegates will initially be registered/linked by Profile Id.
If charges to a Day Delegate become necessary, it is possible to create a reservation for the appropriate Day Delegates, using a specific pre-defined pseudo room type.
The report Event Shortlist (sample_event_shortlist.rep) contains a Print Attendee check box, that when selected and the reports is printed, shows the attendee name, preferences, table, seat, if they are In-house guests or Day Delegates, and the total number of registered attendees for the event.

See Also

Business Block Attendees
Registering Attendees for Events
Function Diary (Shift + F9)
