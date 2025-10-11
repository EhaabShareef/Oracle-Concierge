# Preferences Setup

**Topic**: Preferences
**Category**: Setup
**Source**: Preferences\Setup\Preferences Setup.md
**Generated**: 2025-10-09T10:55:24.199Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Preferences

---

## Documentation Content

# Preferences Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/preferences_2.htm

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
Preferences Setup

Select System Configuration > Profiles > Preferences > Preferences to manage guest preferences to better serve the guest during their stay. Preferences linked to individual profiles will automatically display on the detail section of the Reservation screen. Preferences can be used to retrieve a list of all rooms that match the guests preferences so agents can automatically assign a room when booking the reservation or call corresponding rooms for room blocking.
Search Criteria

Template/Property. Select the Template option button to create and edit  preferences that can be copied to other properties (when the OPP_MHOT Multi-property add-on license code is active). Select the Property option button to manage preferences for an individual property.  You are prompted to select the property.

Property. Select the down arrow to choose a property in order to work with its preferences setup (available if the OPP MHOT Multi-Property add-on license code is active, and if the Property option button is selected).

Preference Group . Select the down arrow to choose a preference group code from the preference group list (for example, Room Features, Newspaper, Floor, Room Type, Interests, etc.). Preference Groups are configured in System Configuration > Profile > Preferences > Preference Groups. Some examples might include:

Room Feature Preference is commonly used to designate physical attributes of a room (corner room, high floor, jacuzzi tub, pool view, balcony). When searching for a room in OPERA for pre-blocking or during check in, these room features can be used to find a room with matching preferences. These room features can be attached to a guest’s profile and will always be used when searching for a room for future reservations.
Floor Preference is used to designate the specific floor the room is on (1st floor, 2nd floor), or generally a high or a low floor. This preference, also used in the Floor Plan [Shift+F5], is configured on each room and can also be attached to a guest’s profile. If attached, it will be used when searching for a room during pre-blocking or check-in and for any other future reservation for that guest.
Smoking Preference allows for rooms to be identified as either smoking or non smoking. These preferences can be attached to a guest profile so that only those rooms will be searched for during pre-blocking, check-in, or for any future reservation. The personal smoking preference will also appear in the upper right corner of the reservation.
Specials is used to indicate items the guest would like (early arrival, fresh flowers in the room, a bathrobe, late arrival). Special requests could be similar to room features, but room features are only physical attributes of a room. Specials are not associated with a particular room, but are generic requests that guests may have which could be linked by way of the guest reservation. If a guest is requesting a late check- in, this should be entered as a special because it will generate an entry on the specials report for the Front Office Manager to handle on the day of arrival. If the guest is specifically asking for a jacuzzi, the request should be entered as a room feature, since this is a permanent physical feature of a room.
User Defined Preference may include a selection of daily newspapers, choice of beverages for an honor bar, children's amenities, personal services such as personalized business cards and stationery, pressing of one suit upon arrival, or overnight shoeshine. These are recorded on the profile and can be utilized for reporting and tracking.
Interests. This preference group is provided by OPERA SID data. It is meant to include any personal interests a guest might have such as sports events, the arts, etc.

Key Options can be used to designate selected rooms or hotel areas (e.g., Pool, Executive Level, Exercise Room) that can be included in the specifications when keys are generated for a guest's room (see Interfaces for details). These key options may be associated with specific guest room numbers (see Rooms Setup) so that if that room is selected for the guest, the key options automatically appear on the Cut Keys screen in the Key Options field when room keys are generated.

Preference Code. Select the down arrow to choose the preference code from the preference code list.
Preferences Grid

X. (Available when the OPP MHOT Multi-Property add-on license code is active and  the Template option button is selected.) An X in this column indicates that the preference has been selected for the Copy activity (copy to properties). Multiple preferences may be selected. To select a preference highlight the entry and press the spacebar. Or you may click in the X column to the left of the entry you want to select. Use the All and None buttons to select or un-select all records.

Preference Code. Code for this preference.

Description. Description of the preference. When adding or editing a preference, select the Globe button for full translation functionality from the Multilanguage Descriptions screen (See Multilanguage Descriptions for details).

Global. (Visible if the OPP MHOT Multi-Property add-on license code is active and when the Property option button is selected.) An X in this column indicates that the preference is available at other properties.

Seq. Number that controls the order in which this preference displays in the list of preferences.
Creating and Editing a Preference Code

New preference codes can be created starting from the Preferences screen when the Template option button is selected. Preferences may then be copied to properties where they may be edited for the property. Select the New button to create a new preference code. To edit an existing preference, highlight the preference and select the Edit button. The Preferences - New or Preferences - Edit screen appears, as appropriate.

Preference Group. Select the down arrow to choose a preference group from the list of values.

Preference. Code that identifies the preference item in the preference group.

Note: Preference Codes can be configured with special characters. This is particularly useful when creating preferences in different languages that require special characters such as the Umlaut ( ï¿½ ), the Tilde ( ~ ) and the Acute ( ï¿½ ).

Description. Word or phrase that explains the preference item in the preference group.

Display Sequence. Enter a number that controls the position of the preference in listings. Preferences without a sequence number will display in alphabetical order following those preferences that have a sequence number.

Global. Select this check box if this preference option is to be available for selection at all properties (visible if the OPP MHOT Multi-Property add-on license code is active).  For example, Newspaper preferences (e.g., Greenfield Recorder, Ft. Myers News Press) would probably not be global, while the Foam Pillow preference in the Specials group might be made global.

Note: You may also use the Copy option from the Preferences screen (when Template option button is selected) to copy a preference code to selected properties. However, changes made to the preference that is set as global will be immediately reflected at other properties, while changes made to the preference template must be explicitly copied to the target properties.

OWS Allowed. (Only displayed when the OWS > Enable OWS Preferences Filter parameter is set to Y.) Select to allow the preference to be returned by the Query LOV response of the OWS Information web service and the FetchPreferenceList response of the OWS Name web service.
Copying Preferences to Properties

When the OPP_MHOT Multi-property PMS add-on license is active and the Template option button is selected, you may copy preferences created as templates to properties. To do so, mark an X in the X column next to the preference you want to copy. Use the All or None buttons to select or unselect all preferences. Then select the Copy button. From the Property List, select the properties to copy the marked preferences to.

See Also

Preference Groups Setup
