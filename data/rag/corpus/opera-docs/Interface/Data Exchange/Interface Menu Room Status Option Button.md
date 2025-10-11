# Interface Menu Room Status Option Button

**Topic**: Interface
**Category**: Data Exchange
**Source**: Interface\Data Exchange\Interface Menu Room Status Option Button.md
**Generated**: 2025-10-09T10:55:20.933Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Interface

---

## Documentation Content

# Interface Menu Room Status Option Button

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/understanding_the_room_status_screen_room_status_radio_button.htm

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
Interface Menu Room Status Option Button

The Room Status option button is to configure the status of third-party systems that may exist or be used in a hotel room, such as PBXs and other telephone systems, guest messaging systems, video entertainment and movie systems, minibar systems, and so on.

To configure the status of third-party systems that may exist or be used in a hotel room, select the Room Status option button, select the appropriate interface in the Interfaces grid, and then select the OK button. The Room Status screen appears, displaying the available configurations for the selected interface. Refer to Understanding the Room Status Screen When the Room Status option button is selected (below) for additional information.
Room Status Screen

When the Room Status option button is selected, the Room Status screen displays the status of the available configurations for the selected interface (from the Interface menu). The Room Status screen consists of three main areas; the Search Criteria, the Grid, and the Buttons. The configuration options available in each of the three areas vary and are based on the type of interface selected and its capabilities, and how it is utilized at the property.
Search Criteria

Extn. Select the down arrow to choose a room extension number.

Room. Select the down arrow to choose a room number.
Grid Area

The grid is interactive and displays the status of the available features for the selected interface. Certain columns in the grid are absolute and cannot be modified (such as the room and extension). In other columns, users can modify the status of a specific feature. As an example, a telephone system interface can be used to turn the message light on or off in a guest room, to enable or disable the phone in guest rooms, and to view the status of the phone system.

To change the status of a specific feature, click in the appropriate cell to expose the drop-down arrow and then select the desired feature status, as displayed in the image below.

When the General>Component Room application function is set to Y and component room reservations are checked in (should the component room type and its component rooms be configured for the IFC interface), the Room Status will display the Component Room number and the component room numbers that make it up as single line items. This enables a user to select and change interface room statuses for the component room type or each individual room that makes up the component room.

For Example

Component Room: 1212
Configured Rooms for Component Room: 121 & 122
Component Room Extension: 91212
Configured Rooms for Component Room Extensions:
     121 = 8121,9121
     122 = 8122,9122

When the Reservation is checked in for Component Room 1212, the Room Status would display as:

Display Name Screen

When the Display Name check box is selected from Miscellaneous>Interfaces>Interfaces, the active Phone Vendor IFC is displayed. Select the appropriate interface in the Interfaces grid, and then select the OK button. The Display Name screen displays the available shared rooms for the selected interface.

To manually change the name that is displayed to one of the other sharer names, select the appropriate Display Name check box. The Display Name field can only be selected for one guest name per room. In the above example of room 7777 if Share two Wake is the name to be displayed as the Phone Display Name, click in the Display Name field for that record, which unchecks the Display Name field for Share one Wake.

When the Guest Name selected for display is checked out with Sharers still in the room, the Guest Name sent to the IFC Vendor will be the next available Sharer Name.
A reverse checkout of a guest where a sharer is still in the room will keep the Display Name of the guest that was still in the room.
A reverse checkout to a vacant room will set the Display Name to that reverse checkout guest when the message “Do you want to send the check in to the interface?” is replied to with “Yes” at the time of reinstate.

See Also

Interface Menu
