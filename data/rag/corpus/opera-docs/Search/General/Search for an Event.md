# Search for an Event

**Topic**: Search
**Category**: General
**Source**: Search\General\Search for an Event.md
**Generated**: 2025-10-09T10:55:27.033Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Search

---

## Documentation Content

# Search for an Event

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/search_for_an_event.htm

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
Search for an Event

At the Event Search screen, users can search for events attached to a business block and create a new event or make modifications to an existing one.
Multiple Event Editing

In addition to modifying a single event, users can make modifications to multiple events at the same time if they are attached to the same business block. The following conditions must be met to use this functionality:

The application function Catering > Catering Events or (SFA Global) Blocks > Central Diary is active.
The Business Block ID is entered in the Block/Event ID field.
Under these conditions, the X column appears. When users choose (X) more than one event attached to the business block and select the Edit button, the Event Multi Edit screen appears where multiple events can be modified at once.
Users must have the permission EVENT > EVENT EDIT for that event’s property to make changes on the Event Multi Edit screen. See Editing Multiple Events for more information.Accessing Event Search

Event Search is available in:

S&C (OPS/OPC <version number> OPERA Sales and Catering active license) when the application function Catering > Catering Events is set to Y. Access Event Search from the S&C main menu by selecting Business Management > Events.
S&C Express ( (OPM/OPL<version number>) when the application function Catering > Catering Events is set to Y. Access Event Search from the S&C Express main menu by selecting Business Management > Events.
PMS (OPP <version number> OPERA PMS active license) without an active S&C license, with the active application function Blocks > Diary. Access Event Search from the PMS main menu by selecting the drop-down menu (not available through icon or button) Reservations > Blocks > Events.
PMS (OPP <version number> OPERA PMS active license) with an active S&C license (OPS/OPC <version number> OPERA Sales and Catering) at the property. The following application settings must be active: application parameter Blocks > Show Events and Resource Lookup in PMS, and application function Catering > Catering Events. Access Event Search from the PMS main menu by selecting the drop-down menu (not available through icon or button) Reservations > Blocks > Events.
The Event Search screen can also be accessed from various other points within S&C and PMS, such as selecting the Events button from the Business Block screen, or selecting the Events button from the Profile screen for a company, travel agent, source or contact type profile.

Note: The default sort order on the Event Search screen is Event Start Date/Time, Event Insert Date/Time, Event ID. When events are copied to another date, they will also be copied in this same order.

Note: When Event Postings exist for an event, the Postings lamp displays on the Event Search screen. Clicking the Postings lamp will take you directly to the Event Postings screen.
Search Criteria

Property. In a multi-property environment, select the down arrow to choose the property where you want to search for events. If the Events Search screen is accessed from Business Management > Events, the default property is the login property. If the Events Search screen is accessed from the Business Block Search or Business Block screen and the application parameter Blocks > Pass Booking Resort to EV_FIND is active, the business block property is the default property in this field. When this parameter is not active, the business block property will not pass to the Event Search screen and the Property field will be blank.

From Date. Enter the date from which you want to search for events, or use the calendar tool to select the date. When selecting a From Date, the To Date will be filled in automatically with the same value. If no value is specified the system date will be used as default.

To. Enter the date through which you want to search for events, or use the calendar tool to select the date. If you selected a From Date, this becomes the default. Otherwise, the system date will be used as the default.

Status. Enter a status code or a comma-separated list of status codes. Alternatively, select the ellipsis button to choose statuses from the Status LOV.

Note: When the catering status of a block is a return-to-inventory status such as LOST or CANCELED, and the buttons Packages, Templates or Resources are accessed from either the Event Search or Event Edit screens, the corresponding screens for these options will display in VIEW ONLY mode.

Type. Enter an event type code or a comma-separated list of event type codes. Alternatively, select the ellipsis button to choose event types from the Event Type LOV.

Block Name. Enter all or the first part of the name of the business block that is associated with the events you are searching for. Alternatively, select the ellipsis button to open the Business Block Search screen to find the appropriate business block.

Programme. Enter all or part of the programme ID with which the event is associated. A percentage sign (%) can be entered to bring up any wild cards. This option is available when the Catering > Event Programme application function is set to Y.

Space. Select the down-arrow to choose the function space associated with the events you want to find.

Block/Event ID. Enter the business block ID that is assigned to the booking to find events. Or, enter the event ID assigned to the event you want to find.

Time. Enter the start time of the event you want to access. If you do not know the exact start time, enter an approximate start time and the results will display all events starting within a few hours prior to the actual start time.

Agenda ID. This field is only visible when the Event Search screen has been selected from the F&B Agenda screen (see F&B Meeting Agenda for more information). The Agenda ID will be displayed here. This ID can be used as a search filter.
Advanced Search

To display the advanced search criteria that offers more options, select the Advanced button. The following advanced search criteria are available:

Account. Enter the name of the account that is linked to the event for which you are searching. Only part of the account name is required when searching for an event by account. Alternatively, select the ellipsis button to open the Account Search screen to find the appropriate account.
Contact. Enter the last name of the contact that is linked to the event for which you are searching. Alternatively, select the ellipsis button to open the Contact Search screen to find the appropriate contact.
Filter. Select the down arrow to choose a filter to be applied to this search; available when the General > Filter Search application function is set to Y. Filters can be used to return only those records that meet certain predefined conditions. Select the ellipsis button to access the Filter Maintenance screen.
When creating and using filters, the following rules apply:
A GROUP filter will be visible to all users in that same User Group
A PROPERTY filter will be visible to all users in that Property
A USER filter will be visible only to the user that created the filter
A PUBLIC filter will be visible to all users in all SchemasEvent Details Section

Acct/Com. The name of the Company Account Profile and Communication Method associated with the selected event. When the appropriate View and Edit Profile permissions have been granted, double-clicking on this field will display the Account/Company Profile screen for the profile that is currently populated in the field.

Contact. The name of the Company Contact and Communication Method for the selected event. When the appropriate View and Edit Profile permissions have been granted, double-clicking on this field will display the Contact Profile screen for the profile that is currently populated in the field.

Block Name. The Business Block ID and Business Block name associated with the selected event. When the Blocks > Business Blocks application is set to Y and the Blocks > Block View permission has been granted, double-clicking on this field will display the Business Block screen with the Block information populated. But if the Blocks > Business Blocks application function is set to N, the Blocks > Quick Business Block application parameter is set to Y, and the Blocks > Block View permission has been granted, double-clicking on this field will display the Quick Business Block screen with the Block detail populated.
Events Search Results Grid

X. This column only displays with an active S&C or SFA license code when:

The application function Catering > Catering Events or (SFA Global) Blocks > Central Diary is active.
The Business Block ID is entered in the Block/Event ID search field.
Choose (X) multiple events to edit at the same time. Select the X column to edit all listed events. When the Edit button is selected, the Event Multi Edit screen appears. See Editing Multiple Events for more information.
E. To expand and collapse master events that have sub events attached, highlight the event and select the + and - buttons to the left of the grid. Master events have the letter M displayed in the column to the right of the N (Notes) column.

When a Business Block ID is populated in the Event Search screen for a single block, sub events are automatically expanded for the first 13 events for that block.
When the application setting Blocks > CALCULATE EVENT REVENUE is set to a value greater than 13, (i.e. 20), sub events will be automatically expanded up to the set amount of events (i.e. 20). After the set value of events has been reached, i.e. 20, any events after the 20th will not be automatically expanded.
Day. An abbreviated entry for the day the event is to be held (e.g., Mon, Tue, Wed) displays in this column.

Date. Date when the event is to start.

Ev. Type. Type of event.

Start Time. Time when the event is scheduled to start.

End Time. Time when the event is scheduled to end.

Status. Event status, for example definite, tentative, pending or inquiry.

Name. Event name.

Pk. An X in this column indicates that a catering package is attached to the event. See Adding and Editing a Catering Package for details.

N. An X in this column indicates that notes are attached to the event, see Event Notes for details. The Notes button or the Notes lamp can be selected to access the event notes, see Indicator Lamps for details.

M. Nothing appears in this column if an event has no sub-events or an alternate space attached to it. But if so, the following can be displayed.

M. Represents that the event is the master event.
S. Represents that the events are sub-events of the master event.
A. Represents that the function space is an alternate function space of the master event.
Function Space. Function space reserved for the event.

Rental. Displays the Rental amount configured for the Function Space. If the event is using an F&B Minimum, those figures are taken into consideration when the Rental amount displays in the Search Results grid. This field is not editable in the Search Results grid, but can be changed when the application parameter Catering > Event Search Edit is active by selecting the F9 key in the Function Space field. See Event Space Setup for further details.

Setup. Displays the Setup Style selected for the Function Space. This field is not editable in the Search Results grid, but can be edited when the application parameter Catering > Event Search Edit is active by selecting the F9 key in the Function Space field. See Event Space Setup for further details.

Attendees. Number of attendees expected. When the application function Catering > Attendee Management is active and the event is marked as requiring registration (Events > Details Tab > Registration Req. check box), users can not change the number of expected attendees to below the number of already registered attendees. A message appears stating that this is not possible.

Note: When the number of Attendees is updated on a Master Event, this change is passed to any Alternate Events of that Master and the user is prompted if the changes should be passed to the Sub-Events as well.

Note: When the number of attendees is changed for the menu or menu items on the Business Block > Catering Tab, or Resource screen, or Event screen, those menu items with a configured Demand Factor will be adjusted accordingly. This calculation also applies to the Master Event and Sub-Event. The number of updated attendees will display in the Event Search screen on the Event screen in the Expected Column and

End Date. Date on which the event ends.

Event ID. Event ID assigned to the event.

Ev. Property. Property where the event is taking place. This feature is available when the OPS_MHT2 Multi-property S&C add-on license is active.

Programme. Programme to which the event is assigned. See Event Programme Maintenance for details.

D. An X appears in this column when the Display Doorcard option is checked on the Details tab.

Note: The Doorcard column is editable when the application parameter Catering > Event Search Edit is set to Y.

F/O. This column is visible when the Catering > Use Forecast Value Only application parameter is set to Y. An X appears in this column when the Use Forecast Revenue Only flag is checked on the Event screen Details tab. (See Creating or Editing an Event for more details.) When this column appears and the Catering > Event Search Edit application parameter is set to Y, this column can be made editable or non-editable via the Grid Definition screen settings (the default is editable). When the Catering > Use Forecast Value Only application parameter is set to N, this column is not visible on the Event Search screen and cannot be configured via the Grid Definition screen.

If this column is unselected, you are prompted, "The check box 'Use Forecast Revenue Only' cannot be checked again once the Event is saved. Do you want to continue?" If you uncheck the F/O column and save the change, you cannot re-check the column or the Use Forecast Revenue Only check box on the Event screen Details tab.

If the Catering > Apply Use Forecast Rev Only Change From Event application parameter is set to Y, and you select Yes in response to the prompt, the following prompt appears: "Would you like to update the 'Use Revenue Forecast Only' check box for all Events?" Select Yes to update all events linked to the block.

If the Catering > Apply Use Forecast Rev Only Change From Event application parameter is set to N, and you select Yes in response to the prompt, you are not prompted to update all events linked to the block.

Reg. Visible when the application function Catering > Attendee Management is active. When X displays in the column, it indicates that registration for the event is required. The event is marked as requiring registration when the Registration Required check box has been selected on the Events > Details Tab.
Right-Click Functions for Grid Display

A right-click on the column headers in the search results grid allows you to change the sort order of the search results and make other modifications to the grid. Options include:

Add this Item to Order By. Use this option to add the selected column to the sort order. For example, if the default order by is start date and user wants to order by start date and then status, right click on status and select this option.

Add this item in order by, descending. Use this option to add the selected column to the sort order, in descending order. The same as above except that the sort on status will be in reverse sequence order.

Order by this item in descending order. Use this option to start the sort order using the selected column.

Remove this item from Order By. Use this option to remove the selected column from the sort order.

Don't Order By Any Column. Use this option to display results without a sort order.

Show Existing Order By. Select this option for a text display of the current sort order.

Column. To increase or decrease the width of a selected column in the Search result grid, select the Column option and select Increase Width or Decrease Width. You can also select and drag the right border of the column header to the desired width. The changes only remain in place in the Search grid when the Search screen is open. If you want permanent changes to the column adjustment:

- Select Save Grid in the right-click Order by menu.

- Or, select Modify Grid. The Grid Definition screen appears where you can set the desired width in the Preview Grid and select Save.

Save Grid. Select this option to enable the Modify Grid option to change the display of the columns in this grid.

Modify Grid. Opens the Grid Definition screen which allows you to add or remove columns from the grid, edit column headers, change the column width or the column order and color code the grid.  If the Modify Grid option is grayed out, you must first select Save Grid.

Right-Click Options for Records

Create Event in Grid. Create a new event for this business block, another existing business block, or an entirely new business block directly from the Event Search grid.

Note: When the Block ID field is populated, you can also create a new event for the block by highlighting an existing event in the grid and pressing the Down arrow key. A new row is inserted where you will enter the event Type and other information. To save the entry, select the Search button or press the Up arrow key to move to the previous row. To abandon the entry without saving, select the Clear button.

Convert Regular Event into a Sub event. This option is only allowed for events that are not master events and only if the event is not booked in a function space that requires an alternate space.

Note: In a multi-property environment or when SFA license code is active (OPF<version number>), the master event and the regular event you are converting to a sub event must both be in the current property.

Place cursor on regular event to be converted.
Right-click will show the option to convert the event to a sub event.
The Select a master event screen displays a list of all eligible master events on the same date for the same Business Block for which the regular event could be converted to a sub.
Select the desired master event and click OK.
You will be prompted: 'Do you want to update the sub event with the master event's space?'
Select Yes, or No, based on your preferences.
The event will become a sub event of the selected master event.
Convert a Sub event into a Master event.

Expand the Event Search grid to show the sub event by clicking on the + sign of its master event.
Place cursor on sub event to be converted.
Right-click to convert the sub event to a master event.Buttons

Note: When more than one event is selected, the Event Multi Edit functionality is active (see Editing Multiple Events), and the available buttons are Search, Advanced, Clear, Delete, Reports, Edit, and Close.

Attendees. (This button is available when the application function Catering > Attendee Management is active, if the event requires registration (Events > Details Tab > Registration Req. check box selected, and if the user has the permission Blocks > Attendees Manage or Attendees View.) Select this button to display the Register Attendee screen that contains the list of registered attendees for the event. (Not available with the Event Multi Edit functionality.)

Templates. Select a catering package template for the highlighted event. See Searching for a Catering Package. (Not available with the Event Multi Edit functionality.)

Packages. Assign a catering package to the highlighted event. See Adding and Editing a Catering Package for details. When the account profile (Company, Agent, or Source) associated with the business block has an attached Negotiated Catering Package, a prompt will first appear. The prompt identifies the type of profile and states that a Negotiated Catering Package is attached. Select OK to open the Select Catering Package screen which will be populated with packages linked to the profile. This prompt only appears when the application function Profiles > Negotiated Catering Packages is active for the selected property. (Not available with the Event Multi Edit functionality.)

Resources. Display the Event Resources screen so you can attach new resource items to the highlighted event. If the event highlighted is an Alternate Event, this option is disabled. (Not available with the Event Multi Edit functionality.)

Assign Prg. Assign the highlighted event to an event programme. See Assign Programme for details. (Not available with the Event Multi Edit functionality.)

Notes. Display the Event Notes screen showing any notes that have been entered for this event. See Event Notes for details. (Not available with the Event Multi Edit functionality.)

Copy. The copy process allows you to copy the event you have highlighted in the grid. Events can be copied to another function space, the same or other date, or to another business block. Events cannot be copied to a business block with a catering status that is return-to-inventory (i.e. Cancelled). See Copying or Moving Events for details. (Not available with the Event Multi Edit functionality.)

Delete. Select this option to delete an event or multiple events.

When Edit Multi Event functionality is not active, when Delete is selected, you are prompted Do you want to select additional Events?. Choose Yes to select additional events to delete, or No to delete the originally selected event.
If Yes is selected, the Select additional events screen appears where you can select more events. Clicking on the X in the X column header will mark all the events. When OK is selected at the Select additional events screen, a prompt displays, asking Are you sure you wish to delete the marked events? Select Yes to delete or No to cancel. When the business block has sub events, the Include Sub Events check box displays. When this check box is selected, the Master Event's sub events are also deleted.

When Event Multi Edit functionality is active and Delete is selected, you will be prompted with Are you sure you wish to delete? Select Yes to delete all the marked events. Select No and the marked events will remain marked, but not deleted.
Reports. When a single event is selected for a report and more than one event is associated with the block, you are prompted with Do you want to select additional Events? If so, choose Yes and the Select additional events screen displays (see above) where you can mark additional events. (The Include Sub Events check box does not display as sub events will be listed on this screen.) When OK is selected, the OPERA Reports screen appears where you can select from a list of reports which are related to events. See Reports for details.

When more than one event has been selected, the user does not receive the prompt Do you want to select additional Events? Instead, all selected events will pass to the Report.
Options. Display the Event Options menu for the highlighted event. (Not available with the Event Multi Edit functionality.)

New. Create a new event. You are prompted to select from the following options. (Not available with the Event Multi Edit functionality.)

Selected Business Block - Create an event for the business block for which an event is highlighted on the Event Search screen.
Existing Business Block - Create an event for an existing business block. The Business Block Search screen appears.
New Business Block - Create a new business block and add an event. The Business Block screen appears. The Quick Block screen appears if the Blocks > Quick Business Block application function is set to Y.
Quick Event - Create a Quick Event. The Event screen appears. (Available if the Catering > Quick Event application parameter is set to Y.) Entries can be directly made into the Account and Contact fields and will be used as parameters in the Quick Profile screen. Default reservation types for deduct and nondeduct reservations associated with the Quick Event are set by the Catering > Default Res Type Deduct and the Default Res Type Nondeduct application settings.
When a business block catering status is in a return-to-inventory status (i.e. Cancelled), you cannot create new events for that business block. See Copying or Moving Events for details.

Note: When the Block ID field is populated, you can also create a new event for the block by highlighting an existing event in the grid and pressing the Down arrow key. A new row is inserted where you will enter the event Type and other information. To save the entry, select the Search button or press the Up arrow key to move to the previous row. To abandon the entry without saving, select the Clear button.

Edit. Select this option to edit a single selected event or multiple selected events.

For more details on editing a single event, see Creating or Changing an Event.
For more details on editing multiple events, see Editing Multiple Events.
Close. Select this option to close the Event Search screen. When the application setting CATERING > Function Space Required Warning Event Search is active with a Business Block Status Code and a Business Block ID is populated in the search filter, a warning appears if the event with that status does not have a function space assigned. The message states "There are events with no function space attached. Do you want to continue?" Select Yes to continue to close Event Search with no changes. Select No to proceed to make necessary changes, such as attach a function space, before closing.

See Also

Alternate Event Space
Creating an Event
Editing Multiple Events
Events
Event Options
Indicator Lamps
