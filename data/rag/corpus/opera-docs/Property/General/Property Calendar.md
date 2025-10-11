# Property Calendar

**Topic**: Property
**Category**: General
**Source**: Property\General\Property Calendar.md
**Generated**: 2025-10-09T10:55:24.763Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Property

---

## Documentation Content

# Property Calendar

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/property_calendar_(ctrl+f4)_3.htm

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
Property Calendar

The Property Calendar provides a quick overview of the events and day types that were defined for a certain period of time. Using the calendar, you can see at a glance a broad view of the daily status of the property. For example, you may display total arrivals and departures, availability, occupancy, events, and daily type. Only 12 day type codes show even when more are configured.

Use the Property Calendar to manage events or special periods that can affect rates. Here you can enter certain events which might affect your booking situation. Events can be city-wide festivals, concerts in town, property happenings, etc. You may want to use this option, for example, when you are in the Control Panel (Shift+F2) and see a plus [+] beside the indicated event of the day. This means that there is more than one event on that particular day, but there is no room in the Control Panel to show you the additional events.
The Property Calendar can also be used to organize the order that your property’s rate codes display within a rate query. Day types can be used to increase/decrease existing rates by a certain predefined factor. Day types can also be used to control the sequence of the rates in the rate grid on a daily basis. The date range option allows you to view from one day to a range of days.
The Property Calendar can be helpful in assisting guests when making reservation stay changes, or informing guests making reservations of the local events happening during their stay. Access

The Property Calendar screen is available throughout OPERA (PMS, S&C, and SFA) when the APPLICATION PARAMETER > PROPERTY CALENDAR is set to Y. It can be accessed by selecting:

Reservations > Calendar
Setup > Configuration > Rate Management > Property Calendar > Calendar
Reservations > Room Plan > Calendar button
Ctrl + F3 > Room Plan > Calendar button
Miscellaneous > Track It > Dashboard > Property Calendar button
Miscellaneous > Track It > Dashboard > Events field and ellipse button
Ctrl + F2 > Detailed Availability > Search > Details > Event field and ellipse button
Shift + F2 > Control Panel > Events column
Rate Query Details > Events field and ellipse button
Ctrl + F5 > Group Rooms Control (date field)
Shift + F9 > Function Diary (date field)
Customer Management > Salesrep Dashboard (date field)Property Calendar Screen
Search Criteria

Property. When you access the Property calendar screen by selecting Configuration > Rate Management > Property Calendar > Calendar, the Property Calendar screen appears with the Property search option. (This field is available when the OPP_MHOT Multi-property PMS add-on license is active.) Select the down arrow to choose the property to see the property calendar.

Room Class. Available when the GENERAL > ROOM CLASS application function is set to Y. This is a single select list of all configured room classes that have associated room types and rooms. Once a room class is selected, the availability number shown at the right side of the date block will be based on that room class alone.

Room Type. This is a single-select list of all configured room types. Once a room type is selected, the availability number shown at the right side of the date block will be based on that room type alone.
Grid

Year, Months, Days of the Week. Calendar components. Dates with a yellow background represents a weekend day as configured in the GENERAL > WEEKEND DAYS application setting.

<>. Directional buttons display the previous calendar year or the next calendar year.

Numbers within the dates. By default, the number shown at the right side of each date block indicates HOUSE availability for that date (and matches the Maximum Availability on the Control Panel screen). House availability is calculated as: Total Physical Rooms - Out of Order Rooms + Overbooked Rooms - Total Deduct Rooms. For the current or future dates, double click on this number to display the Detailed Availability screen. The number of available rooms is also shown for the last 30 days. For earlier dates, however, this number might not fully reflect the actual maximum availability because it does not consider fluctuations caused by conditions such as guests extending their stays, walk-ins, or early departures. Statistical reports should be run for a more reliable picture of availability for past dates. HOUSE availability covers all room types. To display availability for a specific room type or room class, select the down arrow to choose the room type or room class from the list of values and then select the Search button. A green number means that there are that many rooms to sell. A red zero or red negative number means that there are no rooms to sell or that the property is overbooked.
Keyboard Navigation

The following keystrokes may be used to change the calendar display shown by the Property Calendar:

Keystroke

Action

Alt+1

Change to January of the currently displayed year.

Alt+2

Change to February of the currently displayed year.

Alt+3

Change to March of the currently displayed year.

Alt+4

Change to April of the currently displayed year.

Alt+5

Change to May of the currently displayed year.

Alt+6

Change to June of the currently displayed year.

Alt+7

Change to July of the currently displayed year.

Alt+8

Change to August of the currently displayed year.

Alt+9

Change to September of the currently displayed year.

Alt+0

Change to October of the currently displayed year.

Alt+Shift+"!"

Change to November of the currently displayed year.

Alt+Shift+"@"

Change to December of the currently displayed year.

Alt+Shift+"+"

Move the display forward by 1 year.

Alt+Shift+"- "

Move the display backward by 1 year.

Buttons

Note: The Day Types feature is available when the RATES > DAY TYPES application function is set to Y. DAY TYPES do not apply to blocks. Blocks are negotiated rates, and therefore, when a block is created, the rate is picked up from the rate code configuration. When reservations are made against the block, the reservation will pickup the rate on the block. Day Type conditions only apply to individual reservations.

Legend. (Available when the RATES > DAY TYPES application function is set to Y.) The legend displays color square boxes that indicate their associated day types on the calendar. (The day type description automatically displays at the bottom of the grid when the cursor is placed on the date.)

Edit. Add a new event or day type to the property calendar. The Edit Property Calendar screen appears.

Click in a date box and select the Edit button to edit the property calendar. The Edit Property Calendar screen appears. The dates covered start with the date you clicked in the property calendar.
Search Criteria

From/End Date. Enter the from and end dates for the range of dates you want to search.

Day Type.  Select the down arrow and choose the day type to search for. The default is blank (all day types). Day types are configured by selecting System Configuration > Rate Management > Property Calendar > Day Type Codes.)

Event. Select the down arrow to choose the event you want to search for. The default is blank (all events). Events are configured by selecting System Configuration > Rate Management > Property Calendar > Event Codes.)
Search Results Grid

Date. Day and date.

Day Type. Day type code that applies to this date. Only one code may apply.

Event. Event type code that applies to this date. More than one code may apply.
Adding Day Types and Events

To add a new day type or event to the property calendar, start from the Edit Property Calendar screen and highlight the date to add the day type or event. Select the New button. The Day Type or Events to Calendar screen appears.

From/To Date. The default From Date and To Date is the date you selected on the Edit Property Calendar screen. You can change these dates.

Day Type. Select the down arrow and choose the day type you want to assign to the dates you chose. Day types are configured by selecting Configuration > Rate Management > Property Calendar > Day Type Codes.)

Event. Select the down arrow to choose an event or events to be attached to the dates you chose, Events are configured by selecting Configuration > Rate Management > Property Calendar > Event Codes.) The Event code will display as text in the date field of the Property Calendar and the event code description displays as text in the bottom left corner of the screen.

Days of the Week. Mark the check boxes that apply to the days of the week to which the selected day type and/or events can apply. By default, all days are selected. If any of the marked days fall within the range of dates defined by From/To dates, that day type and/or events will apply to the date.

See Also

Detailed Availability Screen
Event Codes
Day Type Codes
