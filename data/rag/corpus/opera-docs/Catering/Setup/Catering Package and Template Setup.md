# Catering Package and Template Setup

**Topic**: Catering
**Category**: Setup
**Source**: Catering\Setup\Catering Package and Template Setup.md
**Generated**: 2025-10-09T10:55:15.912Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Catering

---

## Documentation Content

# Catering Package and Template Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/package_template.htm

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
Catering Package and Template Setup

This feature is available in:

S&C (OPS/OPC <version number> OPERA Sales and Catering active license) when the following application settings are active: application function Catering > Event Resources, application function Catering > Event Packages, and application function Catering > Event Packages. Select Configuration > Catering > Catering Packages/Templates > Packages and Templates Setup to access the Catering Packages/Templates Setup screen. This screen is also available in View-only mode by selecting Business Management > Resource Lookup > Catering Packages/Templates > Package and Template Setup.
PMS (OPP <version number> OPERA PMS active license) with an active S&C license (OPS/OPC <version number> OPERA Sales and Catering) at the property, when the following application settings are active: application parameter Blocks > Show Events and Resource Lookup in PMS, application function Catering > Event Resources, application function Catering > Event Packages, and application function Catering > Event Templates. Access the Catering Packages/Templates > Package and Setup from the PMS main menu by selecting the drop-down menu (not available through icon or button) Reservations > Blocks > Resource Lookup > Catering Packages/Templates > Package and Template Setup. The Catering Package/Template Setup VIEW ONLY screen appears.
This screen is the starting point for setting up and maintaining both catering packages and catering package templates.

Templates and packages are alike, except that prices are not pre-assigned to catering templates.  For this reason, templates are useful, for example, when you want to use custom pricing, or when the number of attendees is uncertain. Both catering packages and catering templates can be assigned to events. Packages and templates make it easier for you to set up events because many of the typical resource items and food and beverage choices may already be part of the package or template. This saves you the work of selecting resources for the event.

Note: Catering Template Configuration (Config > Catering > Catering Packages/Templates) is also available when the Sales & Catering Express OPM_<version number> or OPL_<version number> licenses are active. The menu option to configure Catering Templates is only accessible though, when the application function Catering > Event Templates is set to Y. However, this does not grant access to configure Catering Packages. Also available if the application parameter Blocks > Function Space Config is active when the WCS/WSS license codes are not active.
Search Criteria

Property. When the OPP_MHOT or OPS_MHOT Multi-Property license code is active, select the down arrow and choose the property the catering package belongs to.

Code. Identifying code assigned to the package or template.

Web Bookable. Available when the S&C/OWS license code WCS_<version number> Webservices Sales & Catering or WCC_<version number> Webservices Conference Center is active. Also available if the WCS/WSS license codes are not active, but the application parameter Blocks > Function Space Config is active. Select the check box to display only packages that have been configured as Web Bookable.

Duration. Number of days covered by the package or template.

View.

Packages. Displays only the packages.
Templates. Displays only the templates.
Both. Displays both the packages and templates.Search Results Grid

Code. Identifying code assigned to the package or template.

Name. Display name of the package or template.

# Days. Number of days covered by the package or template. For example, a package might include 2 days with lunch and dinner on each day.
Buttons

Details. Based on whether a package or template is highlighted, this is one part of setting up a package. Select this button to go to the Catering Package/Template Details screen, where you will allocate events, times, function spaces, and resources. See Package or Template Details for additional information.

Copy. Highlight a package/template and select this button to copy an existing package/template. When the copy is complete the copied package/template will have a sequential number attached to ensure that there is not duplication (e.g., CBD_1, CBD_2, etc.). You can then customize the copied package or template. See Copying Templates and Packages for details.

Pricing. Available only when the Packages option button is selected, this option allows you to set package pricing. See Catering Package Pricing List for details.
Adding and Editing Packages and Templates

To create a new package or template, select the New button. (If the Packages option button is selected, you will, by default, create  a new package. If the Templates option button is selected, you will, by default, create a new template.) To edit an existing package or template, highlight your choice and select the Edit button. The Template Definition - New/Edit, or the Package Definition - New/Edit screen appears.

Note: When the S&C/OWS license code WCS_<version number> Webservices Sales & Catering or WCC_<version number> Webservices Conference Center is active, an additional check box 'Bookable via Web Site' is available for selection on the Package Definition - Edit or Package Definition - New screen. Also available if the WCS/WSS license codes are not active, but the application parameter Blocks > Function Space Config is active. Selection of this check box will enable the configured catering package to be available for booking via the website. The check box is available for Catering Packages, not Catering Templates. When the check box is selected on the Package Edit screen, user will be prompted if the linked package pricings should also be updated. This check box will only be enabled if the Events attached to the Package have a function space and setup style attached that have been selected as Web Viewable. If the package is updated so that any of the events in the package do not have a space attached or the space /setup style attached is not web viewable, the check box will unchecked and disabled.

Note: The Package Definition screen and the Template Definition screen are nearly identical, except that the Template Definition screen has the Template check box selected.

Property. Available if the OPP_MHOT Multi-property license code is active.  Select the down arrow to choose the property for which the package/template is being configured. This field cannot be edited once the package or template is saved.

Package/Template Code. Enter the package or template code.

Description. Enter a description of the package or template.

Number of Days. Enter the duration, in days, for the package or template.

Template. Select this check box if this is a template. Once the template or package is saved, this option cannot be changed.

Bookable via Web site. Select this check box if this package is available to be booked via a customer facing web site when the license codes Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> are active. Also available if the application parameter Blocks > Function Space Config is active when the WCS/WSS license codes are not active.

Note: The check box is only accessible if a function space has been attached that is configured as Bookable via Web site.
Package or Template Details

To set up the details for the package, highlight your choice on the Catering Package/Template Setup screen and select the Details button. The Catering Package Setup screen appears.

Note: When the Diary function is active in SFA, Catering Templates can also be configured in SFA. These Catering Templates configured in SFA however, will only have an event schedule with no resources attached, as resources are not available in SFA.

At the top of the screen you see the following view-only information.

Template Code or Package Code. Code identifying this package or template.

Duration. Number of days allotted to the package or template.

Template Name or Package Name. Description of the package or template.

This screen consists of two grids: Events and Resources. Set up an event in the left grid, then, with that event highlighted, set up the resources for the event in the right grid.
Package/Template Events Grid

Use this grid to create, review and edit the events attached to the template or package.

E. A plus sign in this column indicates that the event has sub events. Use the plus sign to view all associated sub events.

Day. Day when this event will be taking place within the whole package (e.g.,  Day 1, Day 2, etc.).

Type. Event type (e.g., Lunch, Meeting, Dinner, etc.).  The Event Types need to be configured prior to creating packages.

Description.  Event description. Defaults from the event type configuration; however, you can edit the event description.

From/To. Default event hours. You can edit the from/to times as necessary.

M. Indicates whether the selected event is a Master or a Sub Event. Either an M or an S will display here if a Master/Sub event is listed and left blank if just a normal event is listed.
Package/Template Resources Grid

Note: When the Catering > Event Resources application function is set to N, the configuration option for catering templates will not display the Package/Template Resources grid.

CS. This column indicates the Item Class sequence for Resource Items.

Seq. Numeric sequence order that resources listed will display in the grid.

Name. Name associated with the listed resource.

Type. Indicates the resource type (e.g., ITEM, SPACE, or F&B).

Qty. Shows the quantity of the listed resource to be included in the package/template.

Attribute. Attribute for the listed resource.

Set Up.  Set up style (e.g., Banquet, Theater, Cocktail, etc.)  Setup style is configured as part of the function space configuration.

Rate Code. Rate Code for the listed resource. This column is only visible for Catering Templates.

Price. Price assigned to the listed resource or function space. This column is only visible for Catering Templates.
Setup Styles

This grid displays the setup styles that have been configured for the function space highlighted in the grid above. See Assign Function Space for details about the information displayed here.

Note: When the Catering Package is attached to a business block in OPERA, the default setup style will be used for web bookings when the S&C/OWS license code WCS_<version number> Webservices Sales & Catering or WCC_<version number> Webservices Conference Center is active. Also available if the application parameter Blocks > Function Space Config is active when the WCS/WSS license codes are not active.

Seq. Sequence number assigned to the setup style.

Name. Description of the setup style.

Code. Setup style code.

Min. Minimum capacity allotted for the setup style.

Max. Maximum capacity allotted for the setup style.

Setup. Number of minutes required for the set up of the setup style.

Set Down. Number of minutes required for the set down of the setup style.

Def. Indicates if the setup style is the default style or not.
Buttons

Space. Select this option to assign the function space (or spaces) that are configured for this catering package/template. See Assign Function Space for details.  The Space button is disabled for Sub Events when the application parameter Catering > SEND EVENTS IN OLD FORMAT is active.

Note: When a Catering Package is booked and the events created, the function space will be automatically assigned. OPERA will check first by sequence, then alphabetically for the 1st function space that is not yet assigned and assign that space. Once the event is created, the space can be updated.

For Web Bookings, the package is available if at least one space linked to the packaged event is available.

F&B. Select this option to access the Select Menu screen where Menu items can be added to the event.

Item. Select this option to access the Select Items screen where non-F&B items can be added to the event.
Adding and Editing Events

To add a new event, select the New button. To edit an existing event, highlight your choice and select the Edit button. The Add Event Setup or Edit Event Setup screen appears.

Day #. The day number the event is to occur on. For instance Day 2 or Day 3.

Event Type. Use the drop-down menu to select the appropriate Event Type. This screen displays the Event Type, Description, and if the event type is web bookable via the web (available when the Webservices Sales & Catering WCS_<version number> or the Webservices Conference Center WCC_<version number> license code is active, or when the WCS/WSS license codes are not active, but the application parameter Blocks > Function Space Config is active).

Event Name. By default this field will populate using the description configured along with the selected Event Type. This field can be over-typed.

From/To. By default, these fields will populate using the time configured along with the selected Event Type. These fields can be over-typed.
Copying Events

To make a copy of an event, including its resources, if any, select the Copy button. The copied event appears below the original event. Use the Edit feature to customize the copied event.
Pricing Events

(Available for Packages only.) Select the Pricing button to set the price structure for this package. Opens the Catering Package Pricing List screen for this package.
Package/Template Resources Grid

Highlight a package or template event  in the left-hand grid to review, add, and edit the resources for that event.

Seq.  Sequence in which the resource will appear, per event, on screen displays and reports. You can directly edit this field.

Name. Name of the resource

Type. Type of resource, e.g., ITEM or MENU.

Qty. Quantity of each resource.

Attribute. Special attribute for the resource (e.g., color, size, model, etc.).
Adding Resources

Select F&B or Item depending on whether you want to add or edit a food and beverage resource (e.g., a menu) or an item resource (e.g., AV equipment, decorations, etc.).  To update the grid with any changes and return your cursor to the top of the list, select the Refresh button.
Adding Food and Beverage Resources

Select the F&B button to display the Select Menu screen. See Adding a Menu to an Event for details.
Adding Item Resources

Select the Item button to display the Select Items screen. See Adding an Item to an Event for details.
Copying Packages and Templates

To copy a package or template, highlight your choice on the Catering Package/Template screen and select the Copy button.

Show Me

 Configuring and Using a Catering Package

See Also

Package Set Up Overview
Package Price List
