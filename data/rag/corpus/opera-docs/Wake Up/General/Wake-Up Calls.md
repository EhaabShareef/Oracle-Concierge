# Wake-Up Calls

**Topic**: Wake Up
**Category**: General
**Source**: Wake Up\General\Wake-Up Calls.md
**Generated**: 2025-10-09T10:55:28.980Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Wake Up

---

## Documentation Content

# Wake-Up Calls

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/wake_up_call_1.htm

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
Wake-Up Calls

Set the Reservations>Wake-up Calls application function to Y to enable the Wake-up Calls feature.

To set, view, and delete wake up calls for individual rooms, for sharing guests within a room, or for rooms associated with  business blocks, select Front Desk> Wake up Calls.

The Wake Up Calls feature is also available from these other points within OPERA:

The Reservation Options menu; select the Wake-up Calls button. This option is available only for checked in guests. (The Reservation Options menu is accessible from the Reservation screen or from the Reservation Search screen.)
Telephone Operator screen [Ctrl+F7] WkUp Call button. This option is available only for checked in guests.
Wake-up indicator lamp on various OPERA screens.Interaction Between OPERA and the PBX Interface

The Wake-up Call feature can be used with or without a wake-up call interface. (The property's telephone PBX usually serves as the wake-up call interface.)

The actual placing of wake up calls is usually handled automatically by the PBX interface. OPERA communicates wake-up call instructions to the interface in one of two ways, depending on the capabilities of the PBX:

When the wake-up call is set up, OPERA immediately sends the instructions to the interface. The PBX stores the instructions and places the call at the proper time. OPERA changes the wake up call status from Pending to Completed as soon as the call order is sent to the PBX.
Note: If the IFC>Wake-up Delay application parameter is set to Y, OPERA can be directed to wait a short time before submitting the wake up call request to the interface. (The specific amount of time is set in the IFC control table.) Such a delay, if used, is usually built in to allow changes to the wake-up call information before submitting the call to the PBX.

OPERA sends the wake-up call instructions to the interface at the exact time the call is to be placed. The PBX then immediately places the call. The wake-up call status is changed from Pending to Completed when  the call order is sent to the PBX.
When the IFC>Wake-Up Calls Failure Notice application parameter is set to Y and a wake-up attempt fails, then a message prompt is displayed in OPERA to notify the user that a wake-up call has failed for the time and room number.Wake-up Calls Screen
Search Criteria

Note: The Wake-up Calls screen only includes search options when it is accessed by selecting Front Desk>Wake-up Calls. When selected from other points within OPERA, the wake-up call information belongs by default to an already-selected room/guest.

Current Time. The current time is shown for your reference on the right side of the search criteria area.

Note: In situations where the property and the database server are in different time zones, the General >Database Timezone application setting must be set to the time zone where the database server is located and the Property Details screen (Configuration>Property>Property Details) Time Zone Region field must be set to the time zone where the property is located.

Room. Enter the room number to search for wake-up calls. You can enter multiple room numbers separated by commas.

Name. Enter the last name (or the first part of the last name) of the guest to search for wake-up calls.

Date. Enter the date to search for wake-up calls. By default, today's business date appears in this field.

Block. Select the down arrow to choose the business block to search for wake-up calls. A list of block codes appears, along with the block begin and end dates. Only business blocks currently in-house are available for selection. This field is not available when the Wake-up Calls - New screen is called from the Reservation options.

Status. Wake-up call status. Color codes next to each option match the background colors shown in the Status column of the Wake- up Call screen grid.

Pending - Select this check box to show pending wake-up calls, that is, wake-up calls that have not yet been placed. This option is selected by default. Pending with a green background means that the date and  time designated for the wake-up call has not yet arrived. Pending with a red background means that the date and time for the wake-up call has passed.
Completed - Select this check box to include completed wake-up calls.
No Answer - Select this check-box to include unanswered wake-up calls.
Cancelled - Select this check box to include canceled wake-up calls.
Below the grid, the following read-only information is displayed for the highlighted wake-up call record.

Arrival. Reservation arrival date.

Departure. Reservation departure date.

Member Type. Guest's primary membership program type.

Level. Guest's membership program level.

Notes. Any text notes that apply to the wake-up call.

Shares. If the highlighted wake-up call belongs to a guest who is sharing, the other sharers are identified in this area.
Screen Fields

By default, wake-up calls are listed in ascending date/time order. To open the Profile screen for the highlighted wake-up call, select the Profile button. To open the Reservation screen for the highlighted wake-up call, select the Resv. button.

X. An X in this field indicates that the record has been selected for status change. To simultaneously change the status for a group of wake-up calls, mark the records to change the status. Then select the new status in the Status field for any one of the selected wake-up calls. The same status change will be applied to all selected wake-up call records.

Room. Room number.

Ext.  Phone extension. Available when the General>Extensions application function is set to Y.

Name. Guest's last name and first name.

Alt Name. If the General>Extended Byte application parameter is set to Y, multiple-byte character sets can be used to enter names in languages that require extended-byte (for example, Chinese). If the profile includes a multiple-byte name, it appears in this field.

Date. Scheduled wake-up call date.

Time. Scheduled wake-up call time.

Status. Status of the wake-up call. Select the down arrow to change the wake-up call status. Options include:

Pending - Wake-up call has not yet been placed. Pending with a green background means that the date and time designated for the wake-up call has not yet arrived. Pending with a red background means that the date and  time for the wake-up call has passed.
Completed - Wake-up call has been placed and answered. This option is not available for selection if wake-up calls are handled by an interface.
No Answer - Wake-up call was placed but was not answered. This option is not available for selection if wake-up calls are handled by an interface.
Cancelled. Cancel the wake-up call (if it has not yet been placed) and delete the wake-up call record. When the wake-up call has a follow-up wake up call associated with it, canceling the main wake-up call will also cancel the follow-up wake-up call.
Note: Use the X field (see above) to mark your selections if you want to make the same status change to multiple records.

VIP. Guest's VIP designation. Available if the Profiles>VIP application function is set to Y.

Block Code. Business block code if the wake-up call belongs to a guest who is associated with a business block.

Due Out. When an X is populated in the column, the reservation is Due Out on the Date that was entered into the Search area.

Note: OPERA looks at the Date entered for the Search in order to determine if the Due Out column is populated with an X. It is not based on the property’s business date. Example: Business Date of the property is 02/01/13. Room 215 is checking out 02/02/13 and has Wake Up calls scheduled for 02/01/13 and 02/02/13. When searching Wake Up Calls for 02/01/13 Room 215 is displayed without the X, when changing the search to tomorrow (02/02/13) Room 215 is displayed with the X.

Follow Up. A check mark appears in this column if the wake-up call request is for a follow up call. A follow-up call cannot be edited. To change the time for the follow-up call, edit the main wake up call. When canceling a main wake-up call, the follow-up call will also be canceled.
Adding and Editing Wake-up Calls

To add a new wake-up call, select the New button. To edit an existing wake-up call, highlight your choice and select the Edit button. The Wake-up Call - New or Wake-up call - Edit screen appears.

Note: When editing an existing wake-up call, you can only change the Time and Notes information on the Wake-up Calls - Edit screen. Use the Cancel status from the Wake Up Calls screen to un- schedule a wake-up call that is pending.

Room. Enter the room number of the room to set up a wake-up call. You can enter multiple room numbers separated by commas. Or you can select the down arrow to choose room numbers from the In House Guest Search screen.  OPERA will not schedule a wake-up call for a guest who is Due Out prior to the date of the wake-up call. When entering a wake-up call from within a reservation, the room number automatically defaults to the guest's room number.
Wake-up Calls for Guests Sharing a Room

You can set up individual wake-up calls for guests sharing the same room, whether or not they have individual phone extensions. If you choose a room number that is being shared, sharing guests will be listed individually on the In House Guest Search screen. You can select the sharers individually to set up separate wake-up calls.

Time. Enter the time for the wake-up call. You can enter the time in 24-hour military clock format (e.g., 1400) or in 12- hour clock format (e.g., 2:00P or 2:00PM or 02:00 PM or 2P ).  When using the 12-hour clock format, if you fail to specify AM or PM, OPERA assumes AM. The time entered must be in the future; if you are setting up wake-up calls for the current business date, the time must be later than the current system time.

Follow Up Call Time. If the guest wants to have a follow-up wake-up call, enter the time here. The time must be later that the time specified in the Time field.

Date From. The date for the wake-up call. By default, tomorrow's date appears here, but you can change this to another future date or the current business date.

No. Days. To place wake-up calls for the same time over a range of dates, starting from the Date From date, enter the number of days here. The last date in the date range automatically appears in the To field. If you enter a To date without specifying a number of days, OPERA will automatically fill in the No. Days field.

Note: If, later, the guest's departure date is changed to shorten his stay, any wake-up calls that would be placed after the departure date are automatically deleted.

If you have selected several rooms in the Rooms field, OPERA will schedule wake up calls for each room on days the guest is in-house during the range of dates specified.

Block. This field is not available when the Wake-up Calls - New screen is called from the Reservation options. To schedule wake-up calls for guests who are associated with a business block, select the down arrow to choose the business block to set up wake-up calls. The In House Guest Search screen appears.

Notes. Enter any comments related to the wake-up calls you are creating or editing.
Preparing the Wake-up Calls Report

Select the Report button from the Wake-up Calls screen to prepare the Wake-up Calls Report.

Provide the following information and select the Preview button to see the report on-screen; the Print button to print the report; or the File button to create the report in PDF format.

Wake Date Range

From Date. Select the start date for the results of the report.

To Date. Select the ending date for the results of the report.

Filter

Wake-up Time From. Enter the earliest wake-up call time to report. If no time is specified, all wake-up times will be reported for the date range selected.

Wake-up time To. Enter the latest wake-up call time to report. If no time is specified, all wake-up times will be reported for the date range selected.

Room Class. Select the down arrow to choose the room classes to report wake-up calls. The default is all room classes. Available if the General>Room Class application function is set to Y.

Block Code. Select the down arrow to choose the business blocks to report wake-up calls. Business blocks that are active during the Wake Date Range you specified are available. The default is all business blocks active during the selected date range.

VIP. Select the down arrow to choose the VIP levels t report wake-up calls. The default is all VIP levels. Available if the Profiles>VIP application function is set to Y.

Status. select the down arrow to choose the statuses of wake-up call you want to report. Options are Pending, Completed, Cancelled, and No Answer. By default, Pending wake-up calls are reported.

Display

Notes. Show wake up call notes.

Alt. Name. Show the guest's alternate name as well as the guest's name

Following is a sample Wake-up Calls Report.

An X appears in the Follow Up Call column if the wake-up call is a follow-up wake-up call.

Show Me

 Creating a Wake-Up Call

See Also

Reservation Screen
Reservation Options
Telephone Operator
