# Reservation Past Statistics (res statistics1 with STA1.FMX)

**Topic**: Reservations
**Category**: Reports
**Source**: Reservations\Reports\Reservation Past Statistics (res_statistics1 with STA1.FMX).md
**Generated**: 2025-10-09T10:55:26.021Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Past Statistics (res_statistics1 with STA1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/res_statistics1_help.htm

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
Reservation Past Statistics (res_statistics1 with STA1.FMX)

The Reservation Past Statistics Report displays the reservation statistics per day, based on the criteria you determine to display.

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the STA1.FMX screen. Choose the property you want to view and select the OK button. The STA1.FMX screen appears.

The report can be used to develop marketing strategies by highlighting strong and weak business trends. Each comparison selected displays a breakdown per day to show the number of rooms, room revenue, average room rate, food and beverage revenue, other revenue, and total revenue.
Selection Criteria
Date

Date Range. The selected From and To Date to run the report for.
Filter

Room Class. Multi Select LOV for filtering on specific Room Classes. Only include Reservations that are made for a Room Type that is in the selected Room Class.  The Room Class filter is only displayed when the General>Room Class application function is active.

To understand the room class calculations review the following example on the % Occ and % Multi Occ room class search terms.
In the following example, the report contains the room class KING and TWIN  % Occ. The same logic applies for % multi occupancy except counts the rooms occupied with more than one person.

When running the report by room class KING and TWIN:

KING % Occ displays the number of rooms occupied in this room class divided by total # rooms for both KING and TWIN (28 / 150 = 18.67%)
TWIN % Occ displays the number of rooms occupied in this room class divided by total # rooms for both KING and TWIN (14 / 150 = 9.33%)
When running the report by room class TWIN (only):

TWIN % Occ displays the number of rooms occupied in this room class divided by total # rooms in TWIN room class (14 / 75=18.67%)
When running the report by room class KING (only):

KING % Occ displays the number of rooms occupied in this room class divided by total # rooms in KING room class (28 / 75=37.33%)
Room Type. Multi Select LOV for filtering on specific Room Types. Only include those reservations that have the selected Room Types attached to the Reservation.
Options

Select a single option to display the breakdown of the Reservation production. A multi select LOV is available for filtering on the selected option. Only include those reservations/rooms that meet the selected criteria. Room Class, Room Type, and Market Code options will automatically populate in the LOV, based on what is selected in the Filter section of the screen.

When selecting to print by ‘City’, you have the ability to type the name of the city you would like to filter. You can enter multiple values separated by commas.

Note: For the Profile filter Options of Region, Country, District, State and City this is the attached Geographical Data that was attached to the main Profile WHEN THE RESERVATION WAS MADE.  If the Profile is changed/updated after the Reservation was made, the new geographical data will only be recognized for all newly made reservations.
Revenue

Net. Revenue will reflect the revenues posted without taxes.

Gross. Revenue will reflect all revenues plus taxes per night per reservation.

Distributed. Select this check box to report advance bill revenue in distributed format. When an Advance Bill is associated with the reservation, revenue will be distributed over the stay period in order to reflect actual revenue generated per day, rather than recording all revenue on the day the advance bill is generated.
Include

Unused Codes. When checked, the report output will include all configured codes, which were active in the time frame specified.  This is only available for the Options of Market Group, Market Code, Source Group and Source Code.
