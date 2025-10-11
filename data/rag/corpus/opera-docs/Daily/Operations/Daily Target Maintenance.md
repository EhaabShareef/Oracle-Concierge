# Daily Target Maintenance

**Topic**: Daily
**Category**: Operations
**Source**: Daily\Operations\Daily Target Maintenance.md
**Generated**: 2025-10-09T10:55:17.656Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Daily

---

## Documentation Content

# Daily Target Maintenance

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/daily_forecast.htm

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
Daily Target Maintenance

To access the Daily Targets Maintenance screen, select System Configuration>Database>Daily Target Definitions. The Daily Targets Maintenance feature supports an ever-changing database. Daily Rooms and Catering targets are entered here and listed by day. They are loaded in a batch process and the room targets can be updated individually in the grid. The room targets are displayed in the Group Rooms Control screen (Ctrl+F5) and in the Rooms Availability & Forecast report (rep_rooms).

When Daily Targets are loaded, edited, or deleted, they are logged in the User Activity Log (Miscellaneous>User Activity Log>Activity Type: Configuration).

Search Criteria

Property. When the OPP_MHT3 Multi-Property Cross Revenue add-on license code is active, select from a list of values of other properties with active multi-property licenses, allowing you to switch between properties.

Date. Select the beginning date for the target period. To enter a new date, manually enter the date or use the calendar tool to choose the date. By default, when this screen is opened the current business date is populated here.
Grid Display - Left Grid

Note: Editing of Room Nights, Average Rate and Room Revenue can be done directly on the grid.

From. A day, listed by its date, that falls in the selected target period.

Nights. Targeted total number of room nights for that date.

Average Rate. Average target rate for that date. This figure can be entered by the user or will be automatically calculated based on the Rooms and Room Revenue entered for that date.

Rooms Revenue. Room Revenue target for that date. This figure can be entered by the user or will be automatically calculated based on the Rooms and Average Rate entered for that date.
Grid Display - Right Grid

Revenue Type. Code used to represent the catering revenue type chosen for the targeted day.

Amount. Amount forecasted for the revenue type for the targeted date.
Daily Targets Maintenance Buttons

Load. Adds a new daily target record. Takes you to the Daily Targets Load screen. Daily targets can be transferred from remote properties to SFA via OXI when the appropriate business events are configured:

LOAD DAILY TARGETS
UPDATE DAILY TARGETS
DELETE DAILY TARGETS
Conditions regarding daily targets:

Only Rooms Nights, Avg Room Rate and Room Revenue can be transferred.
Catering targets are not updated to SFA.
Daily Targets cannot be updated or edited in SFA.Adding or Editing a Daily Target

Property. When the OPP_MHT3 Multi-Property Cross Revenue add-on license code is active, select from an LOV (List of Values) of other properties with active multi-property licenses, allowing you to switch between properties.

From Date. Daily target period start date.

To Date. Daily target period end date.

Note: To Date must be entered to add a Forecast by Revenue Type.

Day of the Week. If you are loading a date range, specify which days of the week this forecast pertains to. All the check boxes are selected by default. Click inside a box to remove the check-mark for the days you do not want to include.

Room Nights. Targeted total number of room nights for that date.

Average Rate. Average target rate for each room night.

Room Revenue. Automatically calculated field that multiplies Room Nights with Average Rate.
Forecast by Revenue Type

Revenue Type. Code used to represent the revenue type chosen for the targeted day.

Amount. The value associated with the revenue type.
Adding or Editing a Daily Target Revenue Type

Revenue Type. listing of all the revenue types that have not been chosen for this period. Every time you add a revenue type to this period it will disappear from the LOV.

Amount. This is a numeric field. You can use decimals.
