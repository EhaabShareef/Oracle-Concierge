# Editing Common Resources for Multiple Events

**Topic**: Editing
**Category**: General
**Source**: Editing\General\Editing Common Resources for Multiple Events.md
**Generated**: 2025-10-09T10:55:18.594Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Editing

---

## Documentation Content

# Editing Common Resources for Multiple Events

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/editing_common_resources.htm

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
Editing Common Resources for Multiple Events

To increase efficiency, Resource Menus and Items can be added, updated, or deleted on multiple events associated with the business block at the same time. This occurs when more than one event is selected on the Event Resources screen and two or more of those events share common resources.

The highlighted common resource can be added and applied to all marked events (Event Resources screen > Quick Insert).
The highlighted common resource can be edited and applied to all marked events (Event Resources screen > Edit > Menu Edit > Edit, Add, Delete).
The highlighted common resource can be deleted and applied to all marked events (Event Resources screen > Delete).
Note: For more information on the description of the Resources screen and for discussion of the adding/editing/deleting of one resource at a time for a single event, refer to the topic Adding and Editing Resources to an Event. This topic, Editing Common Resources for Multiple Events, discusses updating common resources for multiple events.
Accessing the Event Resources Screen

You may access the Event Resources screen from the main menu by selecting Business Management > Events. The Event Search screen appears.

On the Event Search screen, find the event for which you would like to add or modify resources. Highlight the event in the search results grid and select the Resources button. The Event Resources screen appears.
You may also select the Edit button from the Event Search screen to display the Events screen for the highlighted event. From the Events screen, select the Resources button. The Event Resources screen appears.Event Resources Screen

Multiple resources (function spaces, menus, decoration, audio visual equipment, etc.) can be attached to any single event, or to multiple events, at the same time. The Event Resources screen shows a list of these attached resources and offers options to edit them.

Note: When the event or catering status of a block is a return-to-inventory status such as LOST or CANCELED, this screen will display in VIEW ONLY mode.
Title Bar with Common Resources

The Title Bar contains the property name, name of the screen "Event Resources," and when more than one event is selected where resources are shared among them, the "Common Resources Displayed" label appears for easy identification.

Grids Overview

The screen has two grid areas: Event Grid and Resources Grid.
Event Grid

The grid at the top of the screen shows a list of all events belonging to the current business block.

X. Mark an X in this first column to select events where you want to add, delete, or update resources. Selecting the X in the column header marks all events in the Event Grid.

When multiple events are marked for selection, the list of resources in the bottom grid will be those resources the marked events have in common. If no resources display in the bottom grid, then the selected events do not share resources. Resources Grid

The filtering in the bottom grid is based on the Resource’s Internal ID, in case any of the resource's names have been altered by the user. The names of the resources with the same Internal ID will all display with the same name as the first listed event.
Buttons

F&B. Go to the Select Menu screen to allow the addition of a new menu to all events selected.

Item. Go to the Select Item screen to allow the addition of a new non-F&B item to all events selected.

Reports. Selecting this option lists all reports in the Resources report group where you can choose the report to manage, track and analyze Event Resource data. See Reports for more details.

When two or more events are selected in the Event Resource screen, all marked events pass to the report.
BEO. When the application function Catering > Default BEO is configured, this option prints the default BEO using the configured report default parameters for all selected events. See Reports for more details.

Options. Displays the Event Options menu for the highlighted event.

Posting. (Available when the application function Catering > Event Posting is active and the highlighted event is in ACTUAL Status.) Select this button to open the Event Posting screen where you can bill for those costs that are associated with the resources selected for the event.

Discount. Apply a discount percentage to one or multiple resources. This button remains disabled until resources on the Resource Grid is selected (X). Once this button is selected, the Discount Percentage screen displays enabling you to apply the discount. The discount will apply to all marked events sharing the resources. Enter the percentage by which these items should be discounted (the value MUST be between 0.01 and 100.00 with a maximum of two decimal places), then select the OK button. The discount will then be applied to all marked Resources that meet the requirements for discount.

Quick Insert. Make a quick insert of a new Menu or Item resource by configured Article Number or Item Code to all marked events. Menu Items cannot be added from the Event Resources screen. Only items that have been set up for Events in Configuration > Catering > Item Inventory Setup > New/Edit > Item Class > Events check box will be available for a Quick Insert. In a multi-property environment when inserting items or menus that do not exist in the current property, but exist in an alternate property, an LOV displays showing the property / properties that can be selected where the item exists.

Edit. (Only available when one resource is selected.) Edit the resource and apply it to all selected shared events. Double click or select this button to call the appropriate edit screens for either menus or items. If the function space is highlighted then this button is deactivated. To make changes to the function space, go to the Event Space Set Up screen.

When a menu resource is updated, only the changes made during the editing process will be updated to the other marked events. If the same menu is attached to each of the selected events (based on the Resource's Internal ID), but the menu has a different name on the first event marked, all changes will be made to all events except for the Menu Name.

When multiple events are selected and a resource menu is selected for editing:

It is not possible to edit Custom Menu Items. In the Edit Menu screen, the Edit button will be disabled for those custom menu items and it is not possible to make changes to those menu items in the Resource grid. You can delete a Custom Menu Item, but that change will only be done on the menu you are editing. You will be able to Add a Custom Menu Item and it will be added to all of those Menus.
All other fields in the Edit Menu screen are eligible for editing, adding, or deleting.
If a Menu Item does not exist (based on the Internal ID) on the same menu for the other marked events, and the Item is edited or deleted, then changes to that Menu Item will not be updated to the other events.
It is not possible to edit Custom Resource Items. When multiple events are selected, the Edit button will be disabled for those items in the Event Resources screen.
Selections for Multi-Choice Menus will be updated on the selected Events.
Copy. (Available for Posted Resources and Resources that have not been posted. Not available when more than one event is selected.) Copy one or multiple resources to the same or other event. See Copy an Event Note for more details. To make changes to the function space, go to the Event Space Set Up screen. All the marked resources will be copied.

Note: Inactive menu and menu items cannot be copied to the same or other events.

Move. (Posted Resources cannot be Moved. Not available when more than one event is selected.) Move a resource that does not have a posting to another event.See Move an Event Note for more details. To make changes to the function space, go to the Event Space Set Up screen. All the marked resources will be moved.

Delete. (Posted Resources cannot be deleted.) Selecting the Delete button for a resource that is shared by multiple events will delete that resource from all marked events.  When this option is used, a message prompts the user to confirm this choice: 'Do you want to delete the selected Resource(s)?' Choose Yes to proceed with removing the resource from all the marked events. Choose No to not delete the resource from any of the marked events.

Notes. (Not available when multiple events are selected.) Create, edit or delete resource notes for the highlighted resource.

See Also

Adding a Menu to an Event
Adding an Item to an Event
Adding and Editing Resources to an Event
Editing an Attached Item
Function Diary
Moving or Copying Resources
Quick Insert
Resource Notes
Selecting a Function Space
Using Resources
