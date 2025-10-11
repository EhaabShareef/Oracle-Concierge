# Reservation Auto Attach

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Auto Attach.md
**Generated**: 2025-10-09T10:55:25.706Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Auto Attach

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_auto_attach_23352.htm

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
Reservation Auto Attach

To define rules for auto attaching different element types to a new reservation, when the RESERVATIONS > AUTO ATTACH ELEMENTS application function is set to Y, select the Configuration > Reservations > Codes > Reservation Auto Attach Elements menu item to open the Reservation Auto Attach Elements screen.

If the predefined rule applies to a reservation, when the reservation is made, the element type will automatically attach to the reservation. Unless the reservation is a Rooming List reservation that was made via the Group module, then the element type is not attached as the functionality does not apply to reservations made by this method.

The element types that are attached to a reservation are determined by the Rule Type/Based On combination for the Rule Code. These are examples of different Rule Type/Based On combinations that can be created as rule codes:

Specials attached to a reservation based on membership type.
Specials attached to a reservation based on rate code.
Specials attached to a reservation based on room type.
Traces attached to the reservation based on rate code.
Traces attached to the reservation based on room type.
Item inventory attached to a reservation based on profile preference.
Packages attached to a reservation based on membership type.

Search Criteria

Property. Displayed when the OPP_MHOT Multi-Property Base add-on license is active, select the down arrow and choose a property from the list of values and filter search results by property.

Rule Type. Select the down arrow and choose a rule type from the list of values and filter search results by rule type.

Rule Code. Select the down arrow and choose a rule code from the list of values and filter search results by rule code.

Based On. Select the down arrow and choose a based on value to filter search results by the Membership, Rate Code, Preference, Room Type, Adults, Children, or Keyword Type condition on which the rule code is based.

Show Inactive. Select to filter search results to only display inactive rule codes.
Buttons

Refresh. Only available after Auto Attachments are configured. Select to display the Refresh Reservations screen to define the reservations to be refreshed: Checked In Reservations, Pre-Arrival Reservations, and/or Future Reservations (includes Arrival From/To date fields). Reservations that are open by other users are not updated. Selecting the OK button displays the Rate Codes screen to select the Rate Codes to be refreshed. The Rate Codes screen appears for rules that are configured with these Filter Conditions: Contain Multiple Values (exact match), Partially Contains Within (multiple values), and Partially Contains at Beginning. The Rate Codes screen does not appear if only one Rate Code is associated with the selected Rule Code that is being refreshed. After a refresh, a prompt appears to print a report of reservations that were not updated (if those exist). See the topic Reservation Refresh (resv_refresh_bi with GEN14.FMX) for details.
Adding and Editing an Auto Attachment

Select the New or Edit button.

Note: Different fields will be displayed on this screen depending on which Rule Type and Based On values are selected.

Rule Code. Enter the name of the rule code that will be created.

Rule Type. Select the down arrow and choose a rule type from the list of values. The following values are available:

Item (available when the RESERVATIONS > ITEM INVENTORY application function is set to Y)
Package
Trace (available when the RESERVATIONS > RESERVATION TRACES application function is set to Y)
Special
Preference
Room Feature (available when the RESERVATIONS > RESERVATION ROOM FEATURES application parameter is set to Y)
Promotions (available when the RATES > PROMOTIONS application function is set to Y)
The rule type that is selected for the rule code will be the element type that is attached to the reservation. For example, if "Package" is selected as the rule type for the rule code, a package is the element type that will be attached to the reservation if it meets the condition on which the rule type is based. For a Package Rule Type that is based on a membership type condition, the package will only be attached to reservations with the required membership type.

As Specials / Room Features / Preferences are not date specific, when attached to a reservation, these apply for the entire stay. This also applies if there are different Rate Codes on the reservation. For example, a 2 night reservation exists with RACK Rate Code on the first night and CORP Rate Code on the second night, and the Rate Code RACK has a Special of CHOCOLATE. Therefore, the Special CHOCOLATE applies to both nights of the reservation. If there are also attachments for the Rate Code CORP, those are not updated on the reservation when the EOD changes the Rate Code on the reservation.

If a user changes the Rate Code on a reservation that had Specials / Room Features / Traces / Preferences auto attached, those are removed. If the new Rate Code also has auto attached Specials / Room Features / Traces / Preferences, those are added to the reservation.

Only if the Rate Code is changed will OPERA refresh the Auto Attachments. Other critical changes such as Nights, Adults, and so on, do not cause a refresh of the Auto Attachments; this includes the Rate Code being changed on the Group Rooming List screen when Business Block functionality is active. If Specials / Room Features / Traces / Preferences already exist on the reservation that were added manually, any new ones are appended. If the same Special / Room Feature / Preference code already exists, OPERA does not add this to the reservation, to eliminate duplicates. A manually added Special / Room Feature / Trace / Preference is not removed when the Rate Code changes. Special / Room Feature / Trace / Preference Auto Attachments automatically apply to applicable reservations when a Walk-in is performed.

Associated Codes. The label for this field will change depending on the Rule Type that is selected. For example, if you select Item as your rule type, this field will be labeled Associated Items. Select the down arrow and choose codes to associate with the Rule Code. The associated codes define what form the attached element type will take. For example, if Package is the Rule Type that is based on a particular membership type and level, the associated package code might be a free dinner and a bottle of wine. When a reservation is made for that membership type and level, a free dinner and bottle of wine will automatically be attached to the reservation.

Note: When the Preference rule type is selected, the Associated Preferences LOV does not include codes from the Specials preference group or the Room Features preference group. Select Special or Room Feature from the Rule Type LOV in order to select codes from these preference groups.

Note: When the Packages rule type is selected, the Associated Packages LOV displays only those packages that have been configured as Included in Rate. Only package groups where all elements are "include in rate" will be available here for selection. See Package Codes for details.

Based On. Select the down arrow and choose a Membership, Rate Code, Preference, Room Type, Adults, Children, Specials, or Keyword Type condition on which to base the rule type. But the Adults, Children, and Keyword Type options are only available when the Preference Rule Type has been selected.

Note: If the Rule Type is Item, PREFERENCE will auto populate for this value.

The Based On condition that is selected will determine if the rule type applies to a particular reservation and whether or not the element type will be attached to the reservation. If the Rule Type is a Special based on a Membership, the special will only attach to reservations for profiles with the required membership types. The following are a couple of examples of how this would work:
Example 1
A rule can be configured which states that each time the KING room type is used on a new reservation; the Special FLOWER should be added automatically to the reservation.
Example 2
A rule could be configured that each time the rate code FAMILY is used for a new reservation, a trace is sent for the Housekeeping department to advise them that extra blankets need to be delivered to the room.
Example 3
When selecting Trace as a Rule Type, a department must be selected; the pre-configured trace texts for the selected department are displayed. Once a trace text has been selected, it can manually be modified by typing in the Trace Text field. Any changes made to the trace text will automatically be applied to any of the already selected departments.
Example 4
When selecting Promotions as a Rule Type and Special as Based On, the promotion will only attach to reservations that have the Associated Specials.

Property. The Property for the Rule Code. This field is auto populated with the property from the search results.

Inactive. Select to make the rule code inactive.

Advanced. When selected, an ellipsis button becomes available to configure advanced filter conditions (on the Reservation Auto Attach Element Filter screen), for the rule, which are used to determine if the element is attached to the reservation. See Generic Alerts Query for details.

After the filters are selected, the description appears in the lower portion of the Reservation Auto Attach screen.
Special Fields

The below fields will only be displayed when specific Rule Type and Based On conditions are selected.

Mem. Type. (Only displayed when Membership is selected for the Based On condition.) Select the down arrow and choose a membership type from the list of values. When a reservation is made, this is the membership type that will be required for the element type (one that is based on Membership condition) to auto attach to the reservation. Select the down arrow and choose a membership type from the list of values. When selecting a membership type from the list of values, you can choose a membership type that includes all levels or a specific level. For example, if you choose GC (Golden Circle), all levels for this membership type will be added to the rule code. However, if you choose GC - Classic from the list of values, only the Classic level will be added.

Rate Code. (Only displayed when Rate Code is selected for the Based On condition.) When a reservation is made, this is the rate code that will be required for the element type (one that is based on Rate Code) to auto attach to the reservation. Select the down arrow and choose a rate code from the list of values.

Preference. (Only displayed when Item is selected for the Rule Type.) When a reservation is made, this is the preference that will be required for the element type to auto attach to the reservation. Select the down arrow and choose a preference from the list of values.

Note: The Preference LOV does not include codes from the Specials preference group or the Room Features preference group.

Preference Type. (Only displayed when Item is selected for the Rule Type.) This view-only field will be auto populated with a preference group based on the Preference that is selected.

Level. (Only displayed when Membership is selected for the Based On condition.) Based on the Membership Type that was selected, this field will be auto populated with a membership level.

Room Type. (Only displayed when Room Type is selected as the Based On condition.) Select the down arrow and choose a room type.

Trace Text. (Only displayed when Trace is selected as the Rule Type.) Enter the trace text that will be sent to the selected departments. You can also select the button next to this field and choose pre-configured trace texts from the list of values.

When the Number of Adults is Greater Than or Equal To XX. (Only displayed when Preference is selected as the Rule Type and Adults is selected for the Based On condition.) This field allows for a positive numeric number to be entered. When the number of adults for a reservation equals or exceeds the number entered in this field, then the items that were selected in the Associated Preferences field will automatically be attached to the reservation via the Preference field.

When the Number of Children is Greater Than or Equal To XX. (Only displayed when Preference is selected as the Rule Type and Children is selected for the Based On condition.) This field allows for a positive numeric number to be entered. This field allows for a positive numeric number to be entered. When the number of children for a reservation equals or exceeds the number entered in this field, then the items that were selected in the Associated Preferences field will automatically be attached to the reservation and populated in the Preference field.

Keyword Type. (Only displayed when Preference is selected as the Rule Type and Keyword Type is selected for the Based On condition.) Available when the PROFILES > KEYWORDS application function is set to Y, select the down arrow to choose a configured Keyword Type (See Keyword Types for details). By selecting a Keyword Type, when a reservation is made by a profile that has the selected Keyword attached, then the items that were selected in the Associated Preferences field will automatically be attached to the reservation and populated in the Preference field.

Show Me

 Reservation Auto Attachments
