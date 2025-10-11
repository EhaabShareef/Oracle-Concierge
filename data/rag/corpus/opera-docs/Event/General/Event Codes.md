# Event Codes

**Topic**: Event
**Category**: General
**Source**: Event\General\Event Codes.md
**Generated**: 2025-10-09T10:55:18.955Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Event

---

## Documentation Content

# Event Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/event_codes_1.htm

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
Event Codes

Select Configuration > Rate Management > Property Calendar > Event Codes to access the Event Codes screen.

Use Event Codes setup to define event codes for events that may affect property rates and occupancy (e.g., conventions, festivals, entertainment galas, sporting events). OPERA allows special events to be entered and then displayed in the Rate Query screen and the Property Calendar screen. These could be holidays, high occupancy days, groups and conventions, etc.

All event codes can be distributed to multiple properties from the Generic Template Configuration Form if the add-on license code OPP MHOT (Multi-property add-on license) has been activated.

Note: The Rate Management Configuration> Calendar permission controls access to the Property Calendar configuration options including setup of Day Type and Event codes and copying these codes from the template to a property.

Event Code. The abbreviation for the event code (5MAY, FOOTFAN, MEDCONV, STPAT).

Description. The description for the event code (Cinco de Mayo, Football Fantasy, Medical Convention, St. Patrick's Day Parade). This field is limited to a maximum of 100 characters. The event code description displays on the bottom left corner of the Property Calendar when an associated date with an event type assigned to it is selected. In the Detailed Calendar, the event code description displays as a tool tip, visible when hovering over the date label.

Display Seq. Number entered here determines display order for the item in lists. Items having no sequence number appear following sequence numbered items in alphabetical order.

Inactive. Select this check box to mark a code or record as active or inactive. If it is inactive, it is excluded from the display list.

Black-Out. Only available when the Membership>Parameters>Guaranteed Availability for Members application parameter is set to Y for the property. Select to make the event a "Black-Out" date for the property. When the event is marked as a "Black-Out," closed room/rate combinations that fall on this date cannot be overridden and booked for a guest even if the guest has a membership rate that is defined with a rule code to guarantee the rate.
How Event Codes Impact the Function Diary (Shift + F9)

The following logic applies to Day Type and Event Codes and how they impact the display of the Function Diary:

If a Day Type (available when the Rates>Day Types application function is set to Y) is configured, the date will be highlighted in the color assigned to that Day Type and date. See Property Calendar for details on configuring a day type for a particular date or dates.
If an Event Code is configured, the date in will be highlighted in green (indicating an Event Code exists) with a mouse-over hover display on the date that displays the description of the Event Code configured for that date.
If both a Day Type and Event Code are configured, the date will be highlighted in the color configured of that Day Type configured for that date and placing your pointer on the date will display a rollover with the description of the Event Code configured for that date.
