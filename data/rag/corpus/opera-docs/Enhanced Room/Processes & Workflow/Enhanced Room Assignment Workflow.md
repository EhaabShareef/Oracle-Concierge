# Enhanced Room Assignment Workflow

**Topic**: Enhanced Room
**Category**: Processes & Workflow
**Source**: Enhanced Room\Processes & Workflow\Enhanced Room Assignment Workflow.md
**Generated**: 2025-10-09T10:55:18.862Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Enhanced Room

---

## Documentation Content

# Enhanced Room Assignment Workflow

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/enhanced_room_assignment.htm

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
Enhanced Room Assignment Workflow

When the RESERVATIONS > ENHANCED ROOM ASSIGNMENT application function is set to Y, the Enhanced Room Assignment functionality is available to perform an automated assignment of rooms during pre-arrival planning or at the time of arrival. The rooms assigned are based on Rate Codes, Room Features, Specials, and Membership Level, therefore ensuring the best room is assigned to the most valuable guest. Once rooms have been assigned, users have the ability to accept or unassign the suggested rooms and print the assignments.
Room Assignment Workflow

The Room Assignment Workflow screen easily allows configuring ratings/points and associating them to the different areas. Access to this screen is controlled by the following user permissions under the Group PROPERTY CONFIG:

ENHANCED ROOM ASSIGNMENT VIEW - Allows users to view the screen.
ENHANCED ROOM ASSIGNMENT NEW/EDIT - Allows users to modify all tabs of the screen, except for Membership Levels.
ENHANCED ROOM ASSIGNMENT MEMBERSHIP LEVELS - Allows users to modify the Membership Levels tab.
Select Setup > Configuration > Reservations > Room Assignment Workflow. The Room Assignment Workflow screen displays:

Rate Codes Tab
Search Criteria

Rate Code. Select the Rate Code.

Rate Category. Select the Rate Category.

Rating. Select the Rating.
Search Grid Results

X. Select the Rate Code by placing an X in the field. Multiple Rate Codes can be selected to update to the same Rating. When the Rating is selected, a message will prompt to update all selected Rate Codes. When answering Yes, all of the marked Rate Codes are updated.

Rate Code. Displays the configured Rate Code.

Description. Displays the description of the Rate Code.

Category. Displays the Rate Category that the Rate Code is associated to.

Rating. Select the desired rating value: 5 Most Important, 4 Important, 3 Somewhat Important, 2 Less Important, or 1 Least Important.
Buttons

Copy. This button is available for those codes that can be copied to additional properties in a multi-property environment (when the OPP_MHOT license code is active). This button will be enabled when at least one code has been selected. When the Copy button is selected, the Properties screen will display a list of alternate properties. Users can select the properties from the list. When selecting the OK button, the rows selected in the Room Assignment Workflow screen's grid prior to the Property screen will be copied to the selected properties.
Rooms Tab
Search Criteria

Room. Select the Room.

Room Class. Available when the GENERAL > ROOM CLASS application function is set to Y. Select the Room Class.

Room Type. Select the Room Type.

Rating. Select the Rating.
Search Grid Results

The grid displays all previously configured rooms at the property.

X. Select the room by placing an X in the field. Multiple rooms can be selected.

Room. Displays the configured room number.

Room Class. Displays the Room Class associated to the Room.

Room Type. Displays the Room Type associated to the Room.

Description. Displays the description of the Room Type.

Rating. Select the desired rating value: 5 Most Desirable, 4 Desirable, 3 Somewhat Desirable, 2 Less Desirable, or 1 Least Desirable.
Buttons

Copy. This button is disabled because rooms are specific to each property.
Room Features Tab

Note: OPERA matches a room with the requested features. If an exact match is not found, features are removed until a room is found.
Search Criteria

Room Feature. Select the Room Feature.

Description. Enter the Room Feature description.

Rating. Select the Rating.
Search Grid Results

Feature. Displays the configured Room Feature.

Description. Displays the description of the Room Feature.

Rating. Select the desired rating value: 5 Most Important, 4 Important, 3 Somewhat Important, 2 Less Important, or 1 Least Important.
Buttons

Copy. This button is available for those codes that can be copied to additional properties in a multi-property environment (when the OPP_MHOT license code is active). This button is enabled when at least one code is selected. When the Copy button is selected, the Properties screen displays a list of alternate properties. Users can select the properties from the list. When selecting the OK button, the row highlighted in the Room Assignment Workflow screen's grid prior to the Property screen is copied to the selected properties.
Specials Tab
Search Criteria

Special. Select the Special.

Description. Enter the Special description.

Rating. Select the Rating.
Search Grid Results

Special. Displays the configured Special Code.

Description. Displays the description of the Special.

Rating. Select the desired rating value: 5 Most Important, 4 Important, 3 Somewhat Important, 2 Less Important, or 1 Least Important.
Buttons

Copy. This button is available for those codes that can be copied to additional properties in a multi-property environment (when the OPP_MHOT license code is active). This button is enabled when at least one code has been selected. When the Copy button is selected, the Properties screen displays a list of alternate properties. Users can select the properties from the list. When selecting the OK button, the row highlighted in the Room Assignment Workflow screen's grid prior to the Property screen is copied to the selected properties.
Membership Levels Tab
Search Criteria

Membership Type. Select the Membership Type.

Member Level. Select the Membership Level.

Description. Enter the description of the Membership Level.
Search Grid Results

The grid displays all Membership Levels configured for the Membership Type defined in the RESERVATIONS > MEMBERSHIPS IN ROOM ASSIGNMENT WORKFLOW application setting. Data within the grid is read-only for users that do not have the Enhanced Room Assignment Membership Levels permission granted.

Level. Displays the configured Membership Level Code.

Description. Displays the description of the Membership Level.

Type. Displays the description of the Membership Type of the Level.

Rating. Enter the desired rating, up to 4 numeric values.
Buttons

Copy. This button is disabled because Membership Levels are global.
Automatic Room Assignment

The Automatic Room Assignment screen allows users to quickly assign rooms to reservations arriving within the specified dates, and using the selected filters. Users must have the FRONT DESK > ROOM ASSIGNMENT permission in order to access the screen.

Select Front Desk > Room Assignment > Auto button. The Automatic Room Assignment screen displays.
Type

Assign. As each reservation is processed, its name and the assigned room number appear in the Guest and Room fields, respectively. A Status Listing information box displays. OPERA displays room assignments in the information box after all the assignments are processed.

Unassign. Select to unassign the rooms that were assigned to reservations based on the filter criteria. If accessed from a business block, select to remove the assigned room from all reservations for the block. A message box appears after all the unassigns are processed, and the Status Listing shows that all rooms have been unassigned.

Template. Select the down arrow for a single select list of configured templates. The order of the templates is based on the sequence defined when creating the template. To edit a template, select one from the list. The screen will update with the saved defaults. Make any changes that are needed and then select the Save Template button. The Template - New screen displays the information that was previously saved so any changes that are necessary can be made. To just make a small change on an existing template and save it as a new one, select the template from the list. The screen will update with the saved defaults. Make any changes that are needed and then remove the Template Name from the Template field. Select the Save Template button to open the Template – New screen to assign the Code, Description, Sequence, and Default for the new template.
Guests

Indicate the guests to assign rooms for.

Arrival From/To. Define the range of arrival dates to search. If the business date is entered before saving the template, when using the template on a future date, it defaults to the current business date.

Minimum LOS. Enter the minimum length of stay.

ETA From/To. Enter a time range to search for reservations that have a specific estimated arrival time noted on the reservation. This time displays in the property's time format.

Name. Enter the guest's last Name.

Member Level. Select Member Levels from the list.

Room Type. Select Room Types from the list.

Room Class. Select Room Classes from the list. The Room Class filter is only displayed when the GENERAL > ROOM CLASS application function is active.

Rate Code. Select Rate Codes from the list.

Requested Features. Select the list of Room Feature Code values. Check room features (e.g., tile floor, no smoking, balcony, etc.) from the list.
Rooms

Select the room features and statuses of the rooms to include in the assignment.

Features. Specify the room features for the rooms to be chosen for assignment. Only rooms with these features are assigned to reservations. (Not available if the Use Associated Preferences check box is selected.)

Smoking. Select either Smoking or Non-smoking rooms. Only rooms with the selected preference are assigned to reservations. (Not available if the Use Associated Preferences check box is selected.)

Floor. Limit the room assignment to a specified floor; for example, use this option if a group's rooms are all to be on the first floor. Only rooms with the selected preference are assigned to reservations. (Not available if the Use Associated Preferences check box is selected.)

Start from Room. Begin assigning rooms from a specific room number. Select the starting room number from the Available Rooms Search screen.

Dirty Rooms. Select this check box to include Dirty Rooms.

Pickup Rooms. Select this check box to include Pickup Rooms.

Clean Rooms. Select this check box to include rooms with a current status of Clean.

Inspected Rooms. Select this check box to include rooms with a current status of Inspected. The Inspected Rooms check box is only displayed when the ROOMS MANAGEMENT > INSPECTED STATUS application function is active.

Include Due Out Rooms. Select this check box to include rooms of guests scheduled to depart, but who have not yet checked out.

Include Out of Service Rooms. Select this check box to include rooms that are identified as Out of Service. The Out of Service check box is only displayed when the ROOMS MANAGEMENT > OUT OF SERVICE application function is active.

Use Associated Preferences. Select this check box to include rooms based on the preferences of each reservation and/or profile (along with other criteria such as room status). For example, if the guest has a floor and smoking preference and no room is found meeting that criteria, no room would be assigned. If this check box is unchecked and features are then selected in the Rooms section, OPERA will assign rooms that have those exact features. If no rooms match the selected features, OPERA does not start dropping the features until a match is found.
Buttons

Delete Template. To delete a template, select one from the Template list and then select this button. This message displays: 'Are you sure you want to delete this Template?'

Save Temp. After the desired filter conditions have been defined, this button becomes available to create a new Template. The Template - New screen displays to enter a Code, Description, and Sequence. Multiple common filter templates can be saved that can be accessed by other users within the same property. For example, a common filter criteria may include the Assign option button selected, Member Level = GOLD, and the Inspected Rooms check box selected. Selecting the Default check box makes the Template that is in use the one that opens each time the Automatic Room Assignment screen is opened. After this information has been entered, and the OK button selected, the Template is saved for future use and is available to all users within the same property.

Print. Select to print the Auto Room Assignment report. This button is disabled until after the Start button has been selected and room assignments have occurred. A report is created with general reservation information.

Start. After the desired values have been defined and this button has been selected, OPERA uses the prioritization (Rating/Points) to perform the calculation of which Room Number should be assigned based upon the summation of ratings for each reservation. The system match s the most important guest first to the best available room and work its way through the list.

Notes:
If reservations are calculated with the same priority, OPERA looks at when the reservations were created, and the reservation that was booked earlier obtains the higher priority.

For reservations where a room is not available based on the requested attributes, OPERA exercises the hierarchy and eliminate attributes until it finds a match or flag it as a failed match.

If a reservation has multiple Rate Codes, OPERA uses the weighted average of the Rate Codes in the calculation of the total pre-arrival planning (the value for each rate multiplied by the number of days that the rate is attached, divided by the total days of the entire stay).

When the RESERVATIONS > ENHANCED ROOM ASSIGNMENT application function is active, the room features ranking attached to each room (in the order by condition) will be included when performing the calculation for assigning rooms, even if the reservation does not have features attached.
The room ranking takes precedence over the calculation of the attached room features.
Sample: Room 109 has a Ranking of 2 (Less Desirable) but Room Features attached, like HF=5 (Most Important), Ocean View=4 (Important), Big Screen TV=3 (Somewhat Important)
Total Sum of the ranking would be: 2 5 4 3=13
Room 108 has a Ranking of 5 (Most Desirable) and only one Room Feature attached Ocean View=4 (Important)
Total Sum of the ranking would be: 5 4=9
Room 108 should be selected first because the Room itself has the highest ranking with 5 (Most Important)
Status

Reservations are displayed with potential rooms. If rooms were not blocked due to the reservations not meeting the prioritization criteria, then these reservations will display ‘No rooms are available that match the criteria’. A count of assigned and unassigned rooms displays at the end of the list of reservations.
Auto Room Assignment Report (auto_room_assign)

The Auto Room Assignment report displays the following information:

Guest Name – The Last Name, First Name of the guest on the reservation.
Room – The Room Number (if any) assigned to the reservation.
Room Type – The Room Type of the assigned Room Number.
Arrival Date – The Arrival Date of the reservation.
Departure Date – The Departure Date of the reservation.
Room Features – The guest's Room Features on the reservation.
Specials – The Specials on the reservation.
Remarks – If the room could not be assigned, and the reason.Available Rooms
Reservation Screen

Select Front Desk > Arrivals. The Reservation screen displays suggestions of other available rooms meeting the guest's preferences (in blue text in the lower left corner) when a room number is assigned. The room numbers displayed in blue follow the hierarchy, meaning the best suited room show first.
Payment Method Screen

Select Front Desk > Arrivals > Check In button. The Payment Method screen displays suggestions of other available rooms meeting the guest's preferences (in blue text):
Available Rooms Search Screen

Select Miscellaneous > Show Quick Keys > Room Search or press the F3 Quick Key to display the Available Rooms Search screen.

When the RESERVATIONS > ENHANCED ROOM ASSIGNMENT application function is active and the Available Rooms Search screen is accessed from a Reservation, the available rooms are ordered by the best suited room for the reservation/search criteria. When a room is not found based on all of the requested attributes, OPERA exercises the hierarchy and eliminate attributes until it finds a match.

Show Me

 Pre-Arrival Planning
