# Add a Menu Item to a Selected Menu

**Topic**: Add
**Category**: Menus & Navigation
**Source**: Add\Menus & Navigation\Add a Menu Item to a Selected Menu.md
**Generated**: 2025-10-09T10:55:13.775Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Add

---

## Documentation Content

# Add a Menu Item to a Selected Menu

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/add_a_menu_item_to_a_selected_menu.htm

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
Add a Menu Item to a Selected Menu

It may be necessary to add menu items to pre-configured menus, to exchange unwanted menu items for others, or to create a full menu from separate items by placing them into an empty menu shell. The Add button from the Menu Edit screen allows access to the Add Menu Item(s) screen. (The Menu Edit screen is called from the Edit button of the Event Resources screen - Business Management > Events > Resources > Edit).

Search Criteria

Event Type. Menu items are grouped into menu item classes during configuration in order to make the selection process easier. Each menu item class and each menu item can be assigned to specific Event Types, for which they can be served. When accessing the Add Menu Item screen the current Event Type will be filled into the Event Type search box automatically in order to display only those menu item classes and menu items that are configured for this event type. This can be changed manually to display menu items for another Event Type or all Event Types. Select the appropriate Event Type from the pick box.

Menu Item Name. Enter the menu item name or part of the name.

Article #. If an article number has been assigned to menu items, this can also be used to search for the item.

Property. If the multi-property version of OPERA is installed, select the property where to search for the menu item.
Menu Item Tree and Details Grid

Menu Item Classes are displayed in main groups BEVERAGE and FOOD in a tree format underneath the search criteria. Click on the '+' in front of either BEVERAGE or FOOD to expand the grid to display the menu item classes. These details are View Only from this screen.
Moving the Menu Items To/From the Selected Menu Items Grid

Choose the menu items to add to the menu by highlighting them on the tree and clicking the Add ->button. When you do so, the selected item will move from the tree to the Selected Menu Items grid to the right, where it will be displayed with its full name and configured price. When a Menu Item Class is highlighted, all of the menu items in that class can be added with the Add All -> button. To remove a menu item from the grid, highlight the item in the grid and click the <-Remove button. The menu item will move back to the tree. The Clear All button will remove all of the selected menu items from the Selected Menu Items grid.
Selected Menu Items Grid Fields

C. Course order number for the menu item.

O. Internal order of the menu item within the course.

Name. Menu item name.

Qty. If the Included? check box is selected on the Menu Item Edit screen, this field is calculated from the Total Servings divided by Servings. If the check box is not selected, this field does not contain any calculations.

Sales Price. Specifies the value of this menu item if it were to be sold separately. (if not included in a menu).

Incl? When Y displays, indicates this menu item is included in the total price of the menu it is attached to. When N displays, the item is not included in the total price.
Buttons

Add/Add All. Will copy the highlighted menu item to the current menu in single item mode. In multi-selection mode all items in the menu item grid will be copied Will select the highlighted menu item into the multi-selection grid.

Remove/Clear All. This will unselect a menu item or all menu items from the selection grid before it is copied to the menu.

View. Use this option to see the menu in its entirety in a view-only screen.

Sort. Only available in multi-selection mode.  Sorts the selected menu items in the grid after changes have been made to the course or print order.

New. The Menu Item Configuration screen displays where you can create/add/delete a new menu item. The new menu item is automatically added as a Selected Menu Item displayed on the Menu Item(s) screen.

Custom. The Add Custom Menu Item screen displays where you can create a new menu item for the selected menu. The newly created menu item will be automatically added to the Menu and displayed on the Selected Menu Items grid of the Add Menu Item(s) screen.

Edit. (The menu item can also be edited by double-clicking the item in the grid) The Menu Item Edit screen displays where you can edit a menu item for the selected menu. The newly created menu item displays on the Selected Menu Items grid of the Add Menu Item(s) screen.
Managing the Add Menu Item Screen

Search for the required menu item by using the steps described in Searching for Menu Items
If the Catering > Insert Non Included Menu Items With Event Attendees parameter is set to Y, non included menu items will be inserted with the number of event attendees. When set to N, non included menu items will be inserted with no quantity. Menu items that are configured as "Consumption" are always inserted with no quantity, regardless of the parameter value.
Click on Add->to move the selected menu item into the current Menu.
See Also

Editing an Attached Menu
Menu Item Configuration
Create a Custom Menu to a Selected Menu
