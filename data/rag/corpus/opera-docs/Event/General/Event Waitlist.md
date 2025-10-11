# Event Waitlist

**Topic**: Event
**Category**: General
**Source**: Event\General\Event Waitlist.md
**Generated**: 2025-10-09T10:55:19.011Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Event

---

## Documentation Content

# Event Waitlist

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/about_waitlist.htm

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
Event Waitlist

This feature is available in:

S&C (OPS/OPC <version number> OPERA Sales and Catering active license) when the application function Catering > Event Waitlist is set to Y. Access Event Waitlist from the S&C main menu by selecting Business Management > Waitlist.
PMS (OPP <version number> OPERA PMS active license) with an active S&C license (OPS/OPC <version number> OPERA Sales and Catering) at the property, when the following application settings are active: application parameter Blocks > Show Events and Resource Lookup in PMS and application function Catering > Event Waitlist. Access Event Waitlist from the PMS main menu by selecting the drop-down menu (not available through icon or button) Reservations > Blocks > Waitlist.
The Waitlist screen uses a simple grid format to let you view events waitlisted for a function space, and at the same time view the events that are currently holding the function space in a deduct from inventory status.

You can also access this screen by using the right-click menu option Waitlist Events from the Function Diary.

Search Criteria

Property. This feature is available if the OPP MHT2 or OPS MHT2 license is active. Select the down arrow to choose the property to search for waitlisted events.

From/To Date. Enter the date range to search for waitlisted events. The From Date can also be used on its own; however, to use the To Date you must fill in the From Date first.

Space Name. Select to choose the room in which the waitlisted events you are searching for are scheduled.

Account Name. Select to search for a specific account's waitlisted events. You will be taken to the Account Search screen.

Block Name. Select to display the Business Block Name. The default for this option button is controlled by the application setting Catering > Default Waitlist Display.

Account Name. Select to display the Account Name.

Filters. (Available if the General > Filter Search application function is set to Y.) Select the ellipsis button to choose the filter you wish to use. A filter is a tool to find information in the database. By defining a filter you are defining specific criteria to search for information that matches your needs. Click the Filter button to access the filter maintenance screen.
Use an Existing Filter

Click on the Filter button, select the New button.
Enter the Filter Name, for example you can use your Sales Rep Initials and then a coding for the filter, (e.g., MF-City).
To define user access rights for the filter.
Select Public for everyone to use this filter.
Select User for just this user to access this filter.
Select Group to assign this filter to a specific group.
Select Property to allow only the selected property to use this filter.
Attach Grid Definition. Check to select or define a Grid for the search display results. Click the arrow to select a grid or define a new grid.

Enter the Description of the Filter (e.g., All Account in the City of Naples).
Double click in the Field cell to choose a field name (area of the database) that is relevant for your search.  
Double click in the Operator cell to select the type of search.
Double click in the Value cell to select what exact details to search for.
And / or. To attach a second query, use [And] or [or] and repeat steps 6 - 8. Double click the cell to choose either [And] or [or].  

Now click the OK button [Alt +O] to save and close this new filter.
The results that match this search display on the Contact search grid.Create a New Filter

Use filters to create your own set of searching criteria and save it to use again.

Click on the Filter button, select the New button.
Enter the Filter Name, for example you can use your Sales Rep Initials and then a coding for the filter, (e.g., MF-City).
To define user access rights for the filter:
Select Public for everyone to use this filter.
Select User for just this user to access this filter.
Select Group to assign this filter to a specific group.
Select Property to allow only the selected property to use this filter.
Attach Grid Definition. Check to select or define a Grid for the search display results. Click the arrow to select a grid or define a new grid.

Enter the Description of the Filter (e.g., All Account in the City of Naples).
Double click in the Field cell to choose a field name (area of the database) that is relevant for your search.  
Double click in the Operator cell to select the type of search.
Double click in the Value cell to select what exact details to search for.
And / or. To attach a second query, use [And] or [or] and repeat steps 6 - 8. Double click the cell to choose either [And] or [or].  

Now click the OK button [Alt +O] to save and close this new filter.
The results that match this search display on the Contact search grid.Modify an Existing Filter

Click the Filter button.
Select the filter from the Filter Name menu.
Modify any of the details and click OK, to save and close.Delete an Existing Filter

Select the Filter button.
Click the down arrow next to the Filter Name, and select the filter. Click the OK button.
Select the Delete button.
A prompt displays asking you to confirm, select Yes.
Click the Ok button to return to the screen where you started.

The results to your search display on the grid. To modify the grid display see Customize Search Display Results and Search Grid Color Maintenance.
Fields

Waitlisted Events Grid

(P) Priority. A ranking system that lets you place waitlisted events in a rank order. Each waitlisted event for the day, regardless of which function space it requires, is given a ranking. If a function space becomes available, the waitlisted events come off the waitlist in order of their assigned priority. The logged in user must have the permission WAITLIST PRIORITY to update the priority for a waitlisted event.

Date. Displays the Start Date of this Event.

Begin. Displays the Start Time of the Event.

End. Displays the End Time of the Event.

Account Name or Business Block Name. Displays the Account Name or the Business Block Name, depending on which option is chosen in the search criteria.

Type. Displays the Event Type Code.

(Att) Attendees. Displays the number of Expected Attendees for the Event.

Function Space. The name of the function space that has been allocated to this Event.

BB ID. Displays the system- generated Business Block ID number.

Event ID. Displays the Event ID number.

Event Revenue. The sum of all the revenue allocated to the Event. If there is Current Revenue attached to this booking, this information appears. If there is no current revenue, the Forecasted Revenue will be displayed.

Total (Booking) Revenue. The sum of all the revenue allocated to the Room Block and Events in this entire Business Block. If there is Current Revenue attached to this booking, this information appears. If there is no current revenue, the Forecasted Revenue will be displayed.

(C) Catering Only. If the Business Header is Catering Only a check mark will display in the column, otherwise it will have a blank display.

Rm St. (Room Status). The status of the room business block.

Cat Status. Displays Catering status of the business block.

Current Events Grid

This grid is identical to the Waitlisted Events grid, except that it displays the Events that are currently holding the function space for that date and time. Each time you highlight a Waitlisted Event, its corresponding Current Events display.
Buttons

Display. Access the Event screen for the highlighted event to view / edit resources, etc.

Diary. Access the Function Diary. The parameters for the selected waitlisted Event are passed to the Function Diary.

Business Block. View and/or edit the Business Block for the highlighted event.

Reassign. Change the function space for the highlighted event. This will take you directly to the Event Space Set Up screen. This button will only be accessible if the logged in user has the permission EVENT SPACE EDIT.  Also, this button will be disabled in a remote S&C if the highlighted event was created in SFA and in SFA the button will be disabled if the event was created in a remote property.

Force Availability. Force the highlighted waitlisted Event to "change places" with a current event/s. This button will only be accessible if the logged in user has the permission WAITLIST FORCE.  Also, this button will be disabled in a remote S&C if the highlighted event was created in SFA.  This button is not available in SFA.

Reports. Display the OPERA Reports screen where you can select from a list of reports. (See Reports for details.)
Managing the Waitlist
Creating a Waitlisted Event

Create an Event, block a function space and select non-deduct event status. Save this Event.
Change the event status to a deduct from inventory status.
If the function space is unavailable, the following message will appear "Function Space is not available. Do you wish to waitlist this event: Yes/ No"
If the user selects the Yes option, the Event status will change to Waitlist and the original status will become the newly activated "Turn to Status'.
The Event will be moved to the Waitlist grid for the day in the next sequential priority on the grid.
If the user selects No, then the status change is aborted and the event status is returned to the previous status. The user can change Event parameters (e.g., function space, dates or times) and try again.Changing Priority

Select the Waitlist option on the Business Management menu.  The Waitlist screen appears.
Using the Waitlisted Events grid, find the waitlisted Event to edit.
Highlight this event and in the first column change the priority (P) to the one desired.Forcing Availability

With proper user access rights, the Catering Manager can force availability for a function space.
Select the Waitlist option from the Business Management menu. The Waitlist screen appears.
Using the Waitlisted Events grid, find the waitlisted Event to edit. Highlight the event.
Select the Force Availability button.
The waitlisted event will be given the space in the requested deduct from inventory status and the previous 'Current Event' will be waitlisted.
If this waitlisted Event is a Master Event, then all the sub-events will be moved as well.
If there are resources attached to an event that has been moved from Current Events Grid to Waitlisted Events Grid, all the resources will stay attached to the event.Reassigning Rooms

Select the Waitlist option from the Business Management menu. The Waitlist screen appears.
Using the Waitlisted Events grid, find the waitlisted Event you wish to move to another room. Highlight the event.
Select the Reassign button.
You will be taken to Event Room Set Up grid, for this Event. Select an available room.
