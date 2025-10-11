# Menu Item Configuration - Menu Item Name Grid

**Topic**: Menu Items
**Category**: Configuration
**Source**: Menu Items\Configuration\Menu Item Configuration - Menu Item Name Grid.md
**Generated**: 2025-10-09T10:55:21.994Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Menu Items

---

## Documentation Content

# Menu Item Configuration - Menu Item Name Grid

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/menu_item_configuration_menu_item_name_grid_01a.htm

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
Menu Item Configuration - Menu Item Name Grid

To create menu items and their descriptions, access Configuration>Catering>Menu Item Maintenance. The Menu Item Configuration screen displays with the Menu Item Name Grid on the right-side. When a Menu Item Class Name is highlighted in the left grid, the linked menu items display in the right grid.

The Menu Item Name grid contains columns for the Menu Item Name, Article number, Container, Portion, Sales Price, Included, and if the menu item is Web Bookable (X in the W column). The W column is only available when the license code Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> is active. The W column is also available if the WCS/WSS license codes are not active, but the application parameter Blocks>Function Space Config is active. The menu item is identified as being Web Bookable during the creation or editing of the menu item (see below).

Highlight the Menu Item Name header or an existing Menu Item to activate the buttons for the Menu Item Name grid.

Buttons

Copy. Select an existing Menu Item to copy to another property (in a multi-property environment), or to the same Menu Class, or to another Menu Class.
Create or Edit a Menu Item

Select the New button to create a new Menu Item Class. Or, to edit an existing Menu Item Class, choose the desired Menu Item and select the Edit button. The Menu Item Edit screen displays.

Provide the following information and select the OK button.

Name 1, 2, 3. Enter the menu item name as you want it to appear on all documents and contracts.  Three lines are available so you will not need to use abbreviations. To insert a line break at a specific point, move to the next line. Remember to use upper and lower case and check your spelling.

Restriction. A free-typing field. Use this field to specify any limitations that apply to this menu item. This field will not be printed on any standard documents. It is for information only.

Description. A free-typing field. Use this field to supply additional information about the menu item such as its composition. This field will not be printed on any standard documents.

Origin 1, 2, 3. These fields are only used to provide additional explanation for beverage items, mostly for wines. Enter information such as origin, quality or region for reference by your team members who need this information.

Year. Enter a numeric field. Mostly used for wines or any beverages where vintage is important.

Beverage?. Select this check box to classify the menu item as a beverage. This check box will automatically be marked if the menu item is linked to the Beverage Menu Item Class. If the menu item is classified as Food, do not select the check box. Menu items marked as Beverage will print in the Beverage section of the BEO.

Included. Select this check box to indicate that this menu item is usually included in the total price of a Standard Menu it is attached to. If the box is not checked, it should be charged separately. Typically, most beverages are not included in a menu price as they are charged on consumption basis, whereas food items are mostly included. If this option is selected, the Consumption check box is not available.

Bookable via Web Site. This check box will only display when the license codes Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_version number> are active. This check box is also available if the WCS/WSS license codes are not active, but the application parameter Blocks>Function Space Config is active. Select this option to designate the configured menu item as bookable via the web site.

Note: Selection of this check box is also inherited from the associated Menu Item Class. If the item being configured is assigned a menu item class that has this check box selected, the menu item will also have this check box selected by default. If the menu item being configured is assigned to a menu item class that does not have this check box selected, the check box will not be available on the menu item.

Sales Price. A dollar field used to specify the dollar value of this menu item if it were to be sold separately (if not included in a menu). To compare items that might be exchanged against each other within a menu it is good practice to update this field for most menu items, even if they are seldom used or never sold separately from the menu in which they are contained.

Responsible Department. A multi pick box asking you to select the appropriate department within the hotel's Food & Beverage structure that either provides / organizes this item or needs to know that this item has been booked for a certain function. If values have been selected for this field in the Menu Item Class, the Menu Item will be limited to only those choices.

Revenue Type. A pick box asking you to select the revenue type that should receive the accumulated revenue from this item. Typically, this would be FOOD for food items and BEVERAGE for beverage items. Refer to your Operational Standards for any further explanation.

Note: You may change the revenue type associated with a menu item while the item is attached to a menu. The event  revenue calculations are automatically updated as necessary.

Event Types. Select the event types for the new Menu Item. Select the event types for which this Menu Item should be available by default. The Select Event Types screen contains the Event Type, Description, and the Web column if the license code Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> is active. The Web column is also available if the WCS/WSS license codes are not active, but the application parameter Blocks>Function Space Config is active. An X in this column indicates that the Event Type is web bookable; no X indicates it is not bookable via the web.

Select the OK button to save and close the Select Event Types screen.

Cost. A dollar field used to specify the cost (pre-sales)  figure for each menu item as provided by the Food & Beverage department. This will facilitate the calculation of profit / loss margins on various screen displays and reports.

Article Number. An alpha/numeric field used, where possible, to  associate an article number with each menu item.  Article numbers can make searches for specific menu items faster when using the Quick Insert feature during the booking process.

Portion. A free- typing field. Provide the description of the type of portion this item is prepared and served in.

Print. This check box determines if this item should be printed on internal and external documents — in which case it should be marked — or on internal documents only, in which case it should not be marked. In either case, whether checked or unchecked, the revenue associated with the menu item will be included in reports.

Container. This field is for beverage menu items and denotes the container type this menu item is served in. Food Menu Items will typically not include this field.

Servings. This field indicates how many servings the menu item contains as entered and sold here. For a typical menu item that is included as part of a standard menu the serving would usually be 1.

For Beverage Menu Items enter the number of servings that are obtainable from the container that has been specified above.

For example, if wine is included in a menu and the menu is booked for 40 people, the system will automatically calculate that 10 bottles of wine are needed and attach them to the event with that amount rather than 40. Other revenue, profit and loss calculations are also based on this entry. See also further explanations on the standard menu help, revenue grid explanations.

For Food Menu Items, if this single item is a 'family' or 'large' dish that is meant to serve a specific number of people, you need to specify the number of people that this item is catering for.

Consumption. Select this check box if this item is usually charged on an "as-consumed" basis. If this option is selected, the Included check box is not available.

Inactive. Select this check box to make the menu item inactive. Unselect this check box to make the menu item active.  Inactive menu items are not available to be booked for a catering event; however, if already attached to an event prior to being made inactive, an inactive menu item will not be de-attached from the event and will continue to print on BEOs, Pro-forma reports, and Menu reports (except configuration reports e.g.,  Item List report, Item List Translation report, and Menu Item List report).

If the menu item is attached to a composed menu, upon selecting the Inactive check box you are prompted, "This Menu Item will be unattached from Composed Menus. Do you want to continue?" Reply Yes to remove the menu item from any composed menus where it appears and flag the item as inactive. Reply No if you do not want to remove the menu item from any composed menus where it appears; the menu item will not be flagged as inactive.

Property. Read-only field showing the property to which this menu item is attached.

See Also

Menu Item Class Grid
Menu Item Configuration
