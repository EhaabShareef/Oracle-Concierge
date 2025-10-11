# Availability Calendar

**Topic**: Availability Calendar
**Category**: General
**Source**: Availability Calendar\General\Availability Calendar.md
**Generated**: 2025-10-09T10:55:14.673Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Availability Calendar

---

## Documentation Content

# Availability Calendar

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/availabilitycalendar_dataware_1.htm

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
Availability Calendar

Use the ORS Availability Calendar to view a graphical representation of inventory status on a month by month basis. You can see what rooms and rates are available on specified dates and categorize the results. This screen also allows users to view critical information in one area as opposed to referring to other screens or areas of the application. The Search Criteria includes:

Anticipated sold -  reservations and allotments.
Actual sold reservations - not canceled or wait listed.
Oversell - authorized to sell.
Physical inventory- total rooms for sale. The bottom grid will also show the oversell value (difference between the Oversell Rooms and Physical Rooms).
Restrictions with filters - reservation restrictions for the level specified (including property level). In the calendar, the number of LOS (Length of Stay) restriction will be displayed without a comma separator (e.g., OCCOCOO) on line 1. In the calendar, if the hotel has 100 rooms and 30 rooms are sold and there are 10 rooms in the overbooking level with five out of order, the calendar for that day will show 65^30^5. As an example, the 65 displays the rooms available to be sold, the 30 is the overbooking level, and the 5 is the number of out of order rooms.
Rate and room restrictions - reservation restrictions limited to rate code and room type.
Blocks - reservations for groups and other room allotments.
Dynamic BAR - summary of Dynamic BAR rates that have been set up for the date, rate level, and length of stay (visible when the OPR<version number>ORS license code is active and Dynamic BAR is configured.)
To open the ORS Availability Calendar, select Availability > Availability Calendar.

Search Fields

Select one of the search categories from the Search Type drop down menu. Depending on the category choice, you can narrow down your search according to Property, Length of Stay, Room Type, Rate Group, Room Class, Rate Category, Rate Code, and Rate Class.

The totals appear in the calendar pane. Click on a day in the calendar pane to see the specific numbers for that day in the bottom grid.
Check Box Options

Include OO. Select this check box to include out-of-order rooms in the results.

Include Tentative. Select this check box to include tentative reservations in the results.

With Filters. (Restrictions selected as the Search Type only).  Select this check box to include restrictions with filters in the results.

Rate Strategy. (Restrictions selected as the Search Type only). Select this check box to display Rate Strategy information in the results. When the Rate Strategy check box is selected, check boxes Include OO and Include Tentative do not display. The Strategy button will appear at the bottom of the screen and can be selected to display the rate strategy setup screen where new strategies can be created and existing ones edited.

Date Fields

Year.  Use the + (plus sign) or the - (minus sign) to select the calendar year.

Month. Select the month to display in the calendar.

Range From/To. Enter a range of dates so that the data within the specified range can be loaded into the details grid. You can also enter a From date only to display a single month.
Grids

Calendar. The calendar summarizes the inventory statistics for each day. Data values are separated by ^ and parenthesis. (See example below for when Dynamic BAR has been selected for the Search Type, along with the Length of Stay of 5.) The Rate Level for the LOS of 1 is (3) and is indicated in parenthesis next to the date on the calendar. For the length of stay of 5, the rate level is (7), as indicated in parenthesis in the calendar date block on the top line. The DBAR rate follows the ^ symbol and in this example is $300.00. Users can compare the first line: containing the requested search of LOS for 5 days, (rate level) and ^rate amount with the second line: LOS for one day (rate level) and ^rate amount, which in this example is $700.00.

Details. The bottom grid shows detailed statistics for the specified date range, day selected in the calendar, or Search Type.

This example is when Restrictions is the Search Type.

This example is when the Search Type is Anticipated Sold, Actual Sold, Oversell, or Physical Inventory.

This example is when Blocks is the Search Type.

In this example, the bottom grid displays statistics for the Dynamic BAR search.

Buttons

Strategy. (appears when Restrictions and the Rate Strategy check box are selected as the Search Type.) Opens the Rate Strategy List screen where you can view existing rate strategies and create new or edit existing ones.

Activity. (appears only when Restrictions is chosen as the Search Type). Opens the Restrictions Activity screen that displays a history of the restrictions that have been configured for the selected date, which is shown in the Begin and End Date column.

Detail Avail. Opens the Detailed Availability screen.

Oversell. Opens the Sell Limits screen.

Restriction. (appears only when Restrictions is chosen as the Search Type). Opens the Rate Restrictions screen.

New. (appears when Dynamic BAR is chosen as the Search Type). Opens the Rate Level Configuration screen where you can create new rate levels based on a length of stay, for a date. See Dynamic Best Available Rates (DBAR) Configuration.

Edit. (appears when Dynamic BAR is chosen as the Search Type). Opens the Rate Level Configuration screen where you can edit rate levels based on a length of stay, for a date. See Dynamic Best Available Rates (DBAR) Configuration.

Delete. (appears when Dynamic BAR is chosen as the Search Type). Opens the Rate Level Configuration screen where you can delete rate level and LOS for a date. The DBAR configuration is deleted from the grid and is no longer available.

See Also

Rate Restrictions
Availability Search Screen
Available Rooms
