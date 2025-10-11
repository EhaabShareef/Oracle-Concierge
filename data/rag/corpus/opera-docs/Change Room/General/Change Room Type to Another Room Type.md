# Change Room Type to Another Room Type

**Topic**: Change Room
**Category**: General
**Source**: Change Room\General\Change Room Type to Another Room Type.md
**Generated**: 2025-10-09T10:55:16.079Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Change Room

---

## Documentation Content

# Change Room Type to Another Room Type

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/change_room_type_to_another_room_type.htm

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
Change Room Type to Another Room Type

Note: When not in ORS, a password available from Oracle Systems Development is required in order to run this utility. This utility should be used with extreme caution and understanding of its impact.

Note: New room types must be configured for the property before they can be selected in this functionality.

Note: If the source room type is configured as a Can Be Meeting Room, then the target room type LOV will list only room types that are also configured as a Can Be Meeting Room.

The Change Room Type to Another Room Type utility (Utilities>Property Config>Change Rooms>Change Room Type to Another Room Type) allows for a properties' specified room types on rooms, blocks, and reservations to be changed to another configured room type. Running this routine will update room types for in-house reservations and blocks, and reservations and blocks whose arrival date is the current business date or a future date. Room type is not changed on reservations or blocks for a past date. In addition, running this routine will update all associated room numbers to the newly defined room types and also will update the new room types with the appropriate room class. The old room types that were changed will remain available in the system until they are manually deleted.

For example, assume that room type AAA is changed to AA using the Change Room Type to Another Room Type functionality. The following situations would occur:

Room numbers previously associated with room type AAA are now associated with room type AA. The physical room count for room type AAA now stands at zero.
Reservations made for room type AAA will now display for room type AA on the reservation details (provided the reservation is in-house or the reservation arrival date is the current business date or a future date).
Block headers that held the room type AAA in the room type field, will now display the room type AA (provided the block is in-house or the arrival date is the current business date or a future date).
Block grid allocations will still display the room type AAA after the procedure is run, however the target room type AA will be visible in the block grid and display the inventory that was associated with room type AAA.
Rate Query screen will display both room type AAA and room type AA columns, assuming the active dates for both room types are prior to the current business date. The Physical Inventory associated with the room type AAA column will have shifted and be accounted for with the room type AA column.
Note: Rate Code configuration will not be affected by this functionality. This means that if the old room type AAA was configured on the rate code header/details, the room type AAA will remain after the utility has been ran. If the property requires the new room type AA to be associated to rate codes, the AA room type must be added to the rate code header/detail prior to running the utility.

Prior to actually running the routine, the property will need to be selected, along with the old room types (Source Room Types) and the target room type that will replace them.
Change Room Types Screen

When setting up the Change Room Type to Another Room Type utility, a user will see a dialog help box on the left-hand side of the Change Room Types Screen, which assists the user in participating in the utility procedures. The information will change as the user continues through the utility. Refer to the "To Change a Room Type to Another Room Type" procedure below for details on how to setup and run the utility.

Changing Room Type(s)/Source Room Type(s). This column displays the Source Room Types that will be changed. More than one room type can be selected to be changed at one time within the same Room Type Change Instruction. For example, if a property has been restructured to use two character room types, instead of three character room types, the Changing Type Instruction for this property might look something like the following (See above screen for example visual):

Changing Room Types/Source Room Types would be defined with AAA. A second instruction would be defined with BBB.
Target Room Types. This column displays the Target Room Types, which are the room types that the Source Room Types will be changed to.  Only one target room type can be selected. The Target Room Types column displays the room type that will replace the old room types. Still using the same example, the following would occur (See above screen for example visual):

Room types being changed from three character to two character would have the Target Room type defined as AA and a second Target Room Type as BB.Buttons

Add Room Type Change Instruction. Select this button to open a list of values of room types and choose the Source Room Type to be changed. Selecting this button will begin the setup process for the utility.

Delete. Select this button to delete the highlighted Room Instruction.

Back. Select this button to return to the previous step. If a mistake is made while entering a Changing Room Instruction, this button will return the user to the previous screen.

Next. Select this button to go to the next step in the Utility, which executes the Change Room Type Instructions that have been defined.
Change Room Types Execution Screen

A message displays to inform you that the procedure has started and another message displays when the procedure is completed. Error messages are displayed if the utility encounters problems.

Following the actual error information is advice that the user may want to change the room type on the reservation manually. The user can make the requested fixes and this will insure that in-house and future reservations, blocks, and room number configurations have been successfully changed to the newly defined room types.

The Change Room Type Utility contains informational messages so that when a business block is encountered that cannot be updated, the user will be given the block id and issue that needs to be resolved before the Utility can be restarted.

The log file is available in the webtemp directory on the Application Server and it will automatically open when the Utility stops running.

This Utility can stop running for 2 reasons:

It has completed all requested updates.  In this case, the last line of the log file will read, "Process finished" followed by the date and time.
It runs across a Business Block that cannot be updated.  In this case, the log will identify the Business Block by its Business Block ID and explain what needs to be modified before the utility can continue. Once the Business Block has been corrected, the utility will need to be restarted.  To Change a Room Type to Another Room Type

Go to Utilities>Property Config>Change Rooms>Change Room Type to Another Room Type.
Note: A Change Room Type Login screen will open and a password will need to be entered to log on to the utility. In ORS, there is no password required.

Enter password.

On Change Room Types-Property Selection screen, select the Property down-arrow and choose a property from the list of values.

Select the Next button
On Change Room Types-Enter Instructions for the Changing of Room Types screen, select the Add Room Type Change Instruction button. This will open a list of values of room types. From this list of room types, you will select the "Source Room Type(s)," which is the room type(s) to be changed.

From the Source Room Type list of values, choose the room types to change and select the OK button. More than one room type can be selected. After selecting the OK button, a list of values of "Target Room Types" will open. The Target Room Type is the room type that the Source Room Types will be changed to.

From the Select Target Room Type list of values, choose the Target Room Type that the Source Room Types will be changed to and select the OK button.

On the Change Room Types-Enter Instructions for the Changing of Room Types screen, select the Next button.

On the Change Room Types-Review and Start RT Change Process screen, select the Start button to run the utility.

The Change Room Types-Room Type Change Process Complete screen is displayed upon successful completion of the room type change.
