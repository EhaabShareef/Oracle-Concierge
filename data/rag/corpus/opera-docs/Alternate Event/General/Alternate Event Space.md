# Alternate Event Space

**Topic**: Alternate Event
**Category**: General
**Source**: Alternate Event\General\Alternate Event Space.md
**Generated**: 2025-10-09T10:55:14.143Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Alternate Event

---

## Documentation Content

# Alternate Event Space

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/alternate_event_space.htm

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
Alternate Event Space

The alternate space option (available when the Catering > Alternate Space application function is set to Y) allows for the ability to book alternate function spaces for the same event. This may be needed because the event is booked in an outside function space, and the hotel wants to secure a back up space in case of inclement weather.
Configuration

When setting up Event Spaces from the System Configuration > Reservations > Function Space Classifications > Function Space, select the Force Alternate check box. This forces the user to select an alternate function space anytime the function space is added to an event. Alternate Space Events can have a static name (e.g., 'Alternate') assigned, rather than repeating the event name. A static name can be configured using the application setting Catering > Alternate Space Event Name. If left blank, the event name of the regular event will be repeated for the alternate event.
Operation

When booking a new event through Business Management > Events, selecting a space that has been set up to force an alternate, will force the user to select additional spaces before the event can be saved. All of the alternate spaces will display as sub-events under the master event. Instead of an M or an S displaying in the Master/Sub-Event column, an A will display to inform the user that it is an alternate event. Resources cannot be attached to alternate events.
Switching Spaces

Only the alternate (A) sub-event can be switched. A right-click option, Convert to Master Event, is available to switch spaces. The resources for the master event will have to be moved to the alternate event. When some or all of the resources have been selected to be moved, select the Proceed button to complete the conversion. This process is completed for each of the alternate spaces until there is only one left. When only one alternate space remains, select the last resources to copy over and convert the alternate space to be the master event. This will in turn, add the Alternate function space to the master and remove the last Alternate.
Miscellaneous

Alternate space events cannot have a different date, time or status than the master event. If the date is changed for the master, then it is automatically changed for the alternates and these fields are not accessible on the alternate event.
If the Attendees on a master event are changed, the same change will be made to the Alternate Events.
If the master event is deleted, then the alternate spaces are automatically deleted.
When an Alternate Event is attached to a Catering Package Event, the Alternate Event will be copied with the Catering Package Event when the Catering Package is copied.
Events with an Alternate Space attached, cannot be waitlisted.
When the Catering > Populate Forecast for Alternate Events application parameter is active, Event Forecast figures will be populated for Alternate Events on the Events screen based on the figures configured in Event Forecast Maintenance (Setup > Configuration > Catering > Event Forecast Maintenance). When not active, Event Forecast figures will not populate for Alternate Events.
See Also

Rooms Main Tab
Creating an Event
Searching for Events
Function Diary (Shift+F9)
