# Item Inventory Setup - Item Classes

**Topic**: Item Inventory
**Category**: Setup
**Source**: Item Inventory\Setup\Item Inventory Setup - Item Classes.md
**Generated**: 2025-10-09T10:55:21.063Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item Inventory

---

## Documentation Content

# Item Inventory Setup - Item Classes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/item_classes_grid.htm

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
Item Inventory Setup - Item Classes

Items are categorized into logical entities called item classes which may be used to arrange items according to their use or application. For example, you might have an item class for different kinds of audiovisual equipment, an item class for floral decorations, an item class for recreational equipment, and so on. Item classes enable an efficient search for items when making a reservation or booking an event.

The Item Class grid on the Item Inventory Setup screen shows the item classes that have been configured. You may also add new item classes and edit existing item classes starting from this grid. The Inventory Item Setup screen displays in PMS (PMS_<version number>) and ORS (ORS_<version_number>) when you select Configuration > Reservations > Item Inventory Setup. In Sales & Catering, (OPS_<version number>) access the Item Inventory Setup screen by selecting Configuration > Catering > Item Inventory Setup.

Highlight an item class on the Item Inventory Setup screen's Item Class grid to display the items belonging to that class in the Items grid.

Item Class. Item class name.

Web. An X in this column indicates that the code is bookable via the web site. Available when the Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> license code is active.

Seq. Number that determines the position of the item class in the Item Class list of values that is displayed when you search for an item class and the order in which the item class will print on the BEO.
Adding and Editing Item Classes

To add a new item class, click anywhere in the Item Class grid and select the New button. To edit an item class, double-click on the item class you want to modify or highlight the item class and select the Edit button. The Item Class - New screen or the Item Class - Edit  screen appears.

Code. Enter the item class code.

(Description). Name of the item class.

Display Seq. Number which determines the position of the item class in lists of values and the order in which the item class will print on the BEO.

Note: The PMS and S&C check boxes are only available when both the PMS (OPP <version number>) and OPERA Sales & Catering (OPS <version number>) licenses are active. They are not displayed in either standalone PMS or standalone S&C. All item classes are displayed in the configuration Item Inventory Setup screen Item Class grid, regardless of the check box selections made here.

Reservation. Select this check box to indicate that this item class should be displayed when booking items in PMS.  For example, you would probably check this box if this item class included housekeeping- related items. (This check box is selected by default.)

Events. Select this check box to indicate that this item class should be displayed when booking items in Sales & Catering.  For example, you would probably not check this box if this item class included housekeeping-related items. (This check box is selected by default.)

Note: Either the Reservation or Events check-box MUST be selected in order to save a new or modified Item Class.

Discountable. Select this check box if this item class is discountable.  This means that if a discount percent value is entered on the Business Block screen Catering tab Res Discount % field, all items associated with the business block events that are discountable will be discounted by that percentage. You are prompted to indicate whether you want to make all items in the class discountable. If you respond Yes, the Discountable check box will be selected for all the items in the class. If you respond No, none of the existing items will be marked as discountable, although you may edit individual items to make them discountable and new items will be discountable.

Bookable via Web Site. When the license codes Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> are active, this check box 'Bookable via Web Site' is available for selection on the Item Class - Edit or Item Class - New screen. Selection of this check box will enable the configured item class to be available for booking via the website. Items configured using an item class with this option selected will inherit the selection of this option as well. When a change is made to the item class the user is prompted to also update any items linked to the item class. A prompt asks if you want to update all items in the item class. Respond 'Yes' to make all items in the item class bookable via the web site. (You can unselect the Bookable via Web Site check box for individual items if you want.) Select "No" to make all items in the class not bookable via the web site. The Bookable via Web Site check box will be grayed out and unavailable.

Event Types. (Visible when the Events check box is selected.) Select the event types for which the Items in this class are typically booked. This will facilitate finding Items that are available for specific event types only. The Select Event Types screen contains the Event Type, Description, and the Web column if the license code Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> is active. The Web column is also available if the WCS/WSS license codes are not active, but the application parameter Blocks>Function Space Config is active. A Y in this column indicates that the event type is web bookable; N indicates it is not bookable.

Responsible Department. Select to assign a Responsible Department for the items in this class. Responsible Departments will be inherited by the Items linked to the Class. If the Responsible Departments should change on the Item Class, you are prompted to update any existing Items linked to the Item Class.
Copying Item Classes and Items to Other Properties

(This feature is available if the OPP MHOT Multi-property PMS add-on license is active. For Sales & Catering, this feature is available if the OPS MHOT Multi-property Catering and the OPS MHT2 Multi-property Catering Cross-Selling add-on licenses are active.)

To simplify configuration, resource item classes and items can be copied between properties.

Before an item can be copied to another property, you must first copy the item class to the target property. Highlight an item class in the Item Class grid and select the Copy button. The Property multi-select list of values appears allowing you to choose the properties to which the item class should be copied.

Next, highlight an item in the Item grid and select the Copy button to copy the item to other properties. The Property multi-select list of values appears allowing you to choose the properties to which the item should be copied.

When you copy an item to another property, you are presented with a list of options. You may choose to copy the item attributes, rates, and/or vendors to other properties as well as the item name. (These elements are copied by default.)

If a responsible department does not exist at the target property, OPERA will default the responsible department to the first department configured at the property.

See Also

Item Inventory Setup Screen
Item Grid
Item Attributes
Item Rates
