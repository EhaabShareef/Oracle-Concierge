# Item Inventory

**Topic**: Item Inventory
**Category**: General
**Source**: Item Inventory\General\Item Inventory.md
**Generated**: 2025-10-09T10:55:21.059Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item Inventory

---

## Documentation Content

# Item Inventory

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/invitemlist_iteminventory_1.htm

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
Item Inventory

Use the Item Inventory screen to manage inventory items attached to a reservation. This screen can be accessed many ways:

Select the down arrow next to the Item Inv. field on the Reservation screen.
Or, select the Item Inventory option from the Business Block Options menu. Access the Business Block Options menu from the Business Block Search screen or from the Business Block screen. Select Reservations>Blocks>Business Block>Options. When the OPS<version number> OPERA Sales and Catering license is active, select Business Management> Business Block>Options. The Item Inventory option from the Book Options screen is only available when the user has been granted the permission Blocks>BLOCK EDIT.

The Item Inventory screen can also be accessed by selecting the Item Inventory lamp (see Indicator Lamps for details), from one of the following screens:
Dashboard 1
Dashboard 2
Dashboard 3
ORS Reservation Lookup
OVOS Dashboard (Available when the OPV_<version number> OPERA Vacation Ownership license is active.)
Reservation Screen
Reservation Search
Reservation Snapshot Screen
To print a report of the Item Inventory that is attached to a reservation, simply run the Arrivals: Detailed (res_detailed) report and select the Inventory Items check box on the report filter.

The Item Inventory screen shows the items attached to the current reservation. You may also add or edit attached items and check the availability of items by selecting the Item Inv. button. See Item Availability for information on this feature.

Select the Inv. Limit button to see any limits that are placed on items and combinations of items applicable to the room type selected for this reservation. See Room Type Inventory Limits for details.

The following fields are available on this screen.

Item. The item code for the inventory item.

Item Name. The name of the inventory item.

Quantity. Number of items attached to the reservation.

Total Qty. Available when the reservation is for multiple rooms. The total quantity of the item attached to the reservation (Number of Rooms x Quantity).

Begin Date/End Date. Range of dates and times for which the item is attached to the reservation. The default Begin Date is the reservation arrival date. The default End Date is the departure date. The default begin and end times are set in Item Inventory setup. If the item is included as part of a package, the dates shown here define the period when the package is attached to the reservation.

Package. If the item is a part of a package, the package name.

Note: You cannot use the Item Inventory screen to edit or delete an item that is attached to the reservation as part of a package. The Edit and Delete buttons are unavailable when you highlight an item that is attached to a package. To delete the package or to change the package begin and end dates or package quantity, select the down arrow on the Reservation screen Packages field to open the Packages screen. See Package Selection for details.

Rate Code. If the item is attached to a rate code, the code is shown here.
Buttons

Item Inv. Select to display the Item Availability screen to add or edit items and to check the availability of items. See Item Availability for details.

Inv. Limit. Select to display the Room Type Limit Inventory Combinations screen to modify the maximum number of specific inventory item that may be attached to the reservation. See Room Type Inventory Limits for details.

Description. Highlight a row containing the item whose description you want to view. The Description button is enabled when the item description has been configured in Configuration> Reservations> Item Inventory Setup. Selecting the Description button opens the Item Description screen where more detailed information appears.
Adding or Editing an Attached Item

To add an inventory item to the reservation, select the New button. To edit an item already attached to the reservation, highlight your choice and select the Edit button. The Item Inventory - New/Edit screen appears.

When adding an Item to a reservation, if the Reservations>ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES application parameter is set to Y, the Cashiering>FIXED CHARGES application function is set to Y, and the item has been configured with the Outside of Stay days check box and the Fixed Charges check box checked, the following message is displayed upon saving the Reservation, "Would you like to attach a Fixed Charge for this Item?" Selecting Yes displays the Fixed Charges screen and selecting No returns the user to the Item Inventory screen.

Note: When the OPR_<version_number> ORS license code is active, the Reservations>Populate Package Based on Inventory Selection application parameter is available. When this parameter is set to Y, and you select an inventory item that is attached to a package, the following message displays if the begin date is equal to the reservation departure date:  "Inventory items attached to the departure date will not post to guest folio". This message is presented because the package associated with the item will never post to the guest folio because the reservation will be checked out prior to the posting of the package charge during End of Day processing.

Item. Select the down arrow to choose the item to be attached to the reservation. The item code appears in this field, with a description alongside the field. (This field is read-only when you are editing an existing item.)

Note: The Items LOV allows you to select from a list of inventory items that are designated as Sell Separate. (See Item Inventory Setup for details.)

Begin Date/End Date. Enter the dates for which the item should be attached to the reservation. The default Begin Date is the reservation arrival date. The default End Date is the departure date. The availability times configured for the inventory item are shown alongside the begin and end dates. (The default begin and end times are 12:01 AM and 11:59 PM (0:01 and 23:59 using H24:MI time format) should no times be defined for the item in Item Inventory setup.) These times may be edited, except when the item is associated with the reservation's rate code. When a 12:00 is entered into either the Begin Date Time or End Date Time fields, then Noon will be displayed by the field in Blue text.

When the Reservations>ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES application parameter is set to Y and a number is entered for the Default Duration Days for this item in configuration, then the End Date is automatically populated based on this number. For example, if an item has a Default Duration set to 8 Days and is attached to a reservation with a Begin Date of 7/1/13, the End Date for the item is automatically populated to 7/9/13.

Also when this parameter is active, a couple of other points should be noted:

Once the reservation is checked out and the item is attached for additional days it can be edited via the Item Inventory Lamp. The edit button will be available until the end date of the item is reached. The item can be extended or shortened. When shortening the item time frame it cannot be changed to an end date that is before the current business date. Once the End Date of the item has passed, the item can no longer be edited. Example: The Reservation is from 06/01/13 to 06/02/13 and the item is attached from 06/01/13 to 06/07/13. The current business date is 06/07/13 and the item can still be edited (extended in this case). Once the end of day is processed and it is now 06/08/13 the item can no longer be edited.
When Fixed Charges are attached to a Reservation with an item attached outside of the Stay Dates and the item dates are changed a prompt will ask the user to verify the Fixed Charges set up. This is done so the user can either credit charges (if the item is now attached less days than before) or charge additional days for an item that is extended.
Items that are attached outside of Stay Dates, have to overlap at least one night of the reservation stay dates.
Items that are set up with the ‘Outside of Stay Days’ checked cannot be attached to packages. If an item is currently attached to a Package and the user attempts to select the ‘Outside of Stay Days’ check box, a message will display with the packages the item is currently attached to.
Note: If the begin and/or end times you enter extend beyond the availability times configured for the inventory item, a message appears: "The selected time is unavailable for this item." When you select OK, the times revert to their configured values. You cannot override the restriction.  For example, if a BARTENDER item has availability begin and end times configured as 6:00 PM and 11:00 PM, respectively, you could change the times to 7:00 PM and 10:30 PM. You could not, however, change the begin time to 5:00 PM and/or the end time to 11:30 PM.

Quantity. Enter the quantity of the item to be attached to the reservation. The default is set in Item Inventory setup. When the quantity is updated, it is verified that sufficient inventory is available and if not, then a message is displayed to notify the user that there is insufficient inventory and they can override the quantity if it is a Sell Control item. If the item is not a Sell Control item, then the message notifies the user to check the availability for the item. See Item Inventory Availability for Sell Control details.

Note: The maximum quantities of items attached to a reservation (alone or in combination with other items) may be limited for a specific room type.  See Room Type Inventory Limits for details.

Items may have been configured to automatically add traces to the reservation. If so, you are prompted whether the trace should be attached.
When Manually Added Inventory Items Are Outside of the Reservation Date Range

Note: This description applies when the Reservations>ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES application is set to Y and the Outside of Stay Days check box is NOT selected or the application parameter is set to N.

If an inventory item has been manually added to the reservation and you subsequently change the reservation stay dates (e.g., you change the reservation arrival date) so that the item begin/end dates are outside of the stay date range, the inventory item will be automatically removed from the reservation when it is saved. The following message appears: "Dates for manually added packages and/or inventory items fall outside the reservation dates. These packages and inventory items will be removed."

Notice that once the reservation date range has been changed so that the item dates fall outside the stay dates, the item will still be listed on the Item Inventory screen until the reservation is saved. However, the Edit and Delete buttons are unavailable. This functionality provides a safety net so you may continue working with the guest (perhaps investigating availability of inventory items on alternate dates) without releasing the item back into inventory and risking loss of availability should the guest decide not to change the reservation.
Business Block Item Inventory

When adding items to a block header, these items will be taken out of the item inventory. For example, the block is for a dinner cruise, so the River Boat item is added to the block header. This in turn reserves the boat taking it out of available inventory. Items added to the block header are not intentionally defaulted into the pm reservations for the block.  When items are associated to reservations which are part of the block, these items are independently taken out of the item availability.

Show Me

 Allow Item Inventory Outside Stay Dates

See Also

Item Inventory Setup
