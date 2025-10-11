# History and Forecast (history forecast with FOR4.FMX)

**Topic**: History Forecast
**Category**: General
**Source**: History Forecast\General\History and Forecast (history_forecast with FOR4.FMX).md
**Generated**: 2025-10-09T10:55:20.337Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: History Forecast

---

## Documentation Content

# History and Forecast (history_forecast with FOR4.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/history_forecast_help.htm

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
History and Forecast (history_forecast with FOR4.FMX)

The History and Forecast Report gives you a clear picture of past reservation activity as well as what reservations are anticipated in the future. The From Date defaults to 7 days in the past (from the current business date) and the To Date defaults to the same date the following month -1 (i.e., if today is August 17th, the default would show August 10th to September 9th. The report output is divided into Statistical data and Forecast data).

Note: When the OPR <version number> ORS license code is active, the Select Property screen appears prior to the FOR4.FMX screen. Choose the property you want to view and select the OK button. The FOR4.FMX screen appears.

The history_forecast report output will include both Block Rooms Picked Up (reservations have been made) and Block Rooms Not Picked up (rooms have been reserved in the Block Grid but reservations have not been made) in the GRP columns, but does not include block rooms when the block status is INQUIRY, REGRET and LOST. There is a breakdown between Deduct and Non Deduct.

The Number of Arrival rooms will change (decreases) when a day-use room is checked out. This is consistent with the control panel. The number of departure rooms will not change after a day-use room is checked out.

The revenue prior to the running of the night audit is FORECASTED, based on the reservations rate code/ amount. Once the night audit is run, the room revenue values are based on actual financial transactions that were generated for that date. An example would be if a correction of room revenue were posted in AR for the date, once the night audit is run, and the reservation_stat_daily table is populated from financial transactions, the revenues for that date would DECREASE.

Note: When running the History and Forecast report [history_forecast.rep], the History and Forecast Business Block report [history_forecast_blk.rep], or the Business on the Books report [business_on_the_books.rep] for a date range where multiple-night block or individual reservations had an Advance Bill generated, the total LOS revenue is posted to History the first night after the night audit is run. The daily revenue is then subtracted from Forecast each subsequent night after the audit is run, until the LOS is depleted and/or the reservation block is checked out.

The history_forecast report output can be compared to the business_on_the_books report. See the business_on_the_books information for stipulations involving this comparison. This is not a one to one column comparison for all columns; some comparisons will require manual addition of several columns.
Selection Criteria
Filter

Room Class. Multi-select LOV for filtering on specific Room Classes. The Room Class filter is only displayed when the GENERAL > ROOM CLASS application function is active.

Room Type. Multi-select LOV for filtering on specific Room Types. Only include those reservations that have the selected Room Types attached to the Reservation. The list of values will include Pseudo Room Types and a universal NONE Room Type that will include revenue that is posted without a Room Type (e.g., Passer By, AR and Post It postings). This can be used to exclude PM revenue from the history part of the report by choosing all but the PM room types.
Include

Deduct. Include reservations or blocks with a Reservation Type that is deducted from Inventory.

Non Deduct. Include reservations or non picked up blocks with a Reservation Type that is NOT deducting rooms from Inventory. If not selected, the columns of ‘Non-Ded. Indiv.’ And ‘Non-Ded. Group’ will not be displayed on the report, and the remaining columns will not take the non deduct reservations into account.

Pseudo Rooms. Include reservations made for a room type configured as a Pseudo Room.

Note: For the three check boxes above, this only affects the room-related values, not the revenue related ones. For the statistical portion of the report, the sum of the revenues match that on other reports, such as financial reports.

House Use in Occ. % and ADR. Selected by default, includes House Use rooms in the Occupancy % and Average Daily Rate (ADR) column calculations.

Occupancy % Calculations

The calculation for when House Use is checked and Exclude OOO from Occ. % is checked:

Occupancy % = Total Occupancy * 100 / (Physical Rooms - OOO Rooms)

The calculation for when House Use is checked and Exclude OOO from Occ. % is unchecked:

Occupancy % = Total Occupancy * 100 / Physical Rooms

ADR Calculations

The calculation for when the House Use is checked:

ADR = Revenue / Total Occupancy

The calculation for when House Use is unchecked:

ADR = Revenue / (Total Occupancy - House Use)

Day Use in Occ. % and ADR. Select to include Day Use rooms in the report for Occupancy % and Average Daily Rate (ADR).

No Show in Occ. % and ADR. Select to include No Show rooms in the report for Occupancy % and Average Daily Rate (ADR).
Exclude

Note: The Exclude Section will not be displayed when the Rooms Management > Out of Order application function is set to N.

OOO from Occupancy %. When the Rooms Management > Out of Order application function is set to Y, select the check box to include Out of Order rooms in the Occupancy % figures on the report. When unchecked, the occupancy percentage will ignore any Out of Order rooms in the calculation.

The calculation for when the OOO from Occupancy % check box is checked:

Rooms Sold x 100, divided by Physical Rooms minus OOO

The calculation for when the OOO from Occupancy % check box is unchecked:

Rooms Sold x 100, divided by Physical Rooms.
Rates

Room Revenue. Room Revenue will only reflect the revenues posted with transactions marked as Room Revenue. For each reservation, this can be matched to Reservation > Options > Rate Info > column of Room Revenue for the selected date.

Total Revenue. Room Revenue will reflect all room revenue, package revenue and taxes per night per reservation. For each reservation, this can be matched to Reservation > Options > Rate Info > Total value for the selected date.

Note: Paid Out transactions are not included in the Total Revenue amount.

Net. Select to display the revenue, exclusive of taxes.

Gross. Select to display the overall total revenue, including taxes.

Distributed Revenue. For Advance Bill data, select the check box to the display the revenue on the report for the day in which it was posted for, not when the revenue was actually posted. For example, if a reservation is for 4 nights with a $200.00 room rate, not selecting this check box will show all the revenue generated on the first night for all nights of the reservation, which will be $800.00. Selecting this check box will show the revenue distributed for each night of the reservation and will show as $200.00.
Display

Graph. Select to include a line graph at the end of the report for a visual display of the Room and Room Revenue breakdown by Deduct Individual, Deduct Block, Non Deduct Individual and Non Deduct Block.

Currency. Single-select LOV to allow the report to display revenue in a currency other than the property currency. The currency that is selected here will be used to convert and display revenue on the report from the default currency configured for the property at the current currency exchange rate. Available when the Rates > Multi Currency application parameter is set to Y.
Report Details

The values displayed in each graph are stacked. That means that the values will always display on top of each other. That way the total height of the graph for a given day reflects the total number of rooms/revenue for that day.

Date. Date to which the statistics apply.

Total Occupancy. Total occupied rooms (non-deduct, deduct, individual and group).

Arrival Rooms. Rooms with guests arriving this date. For arrivals, component rooms count as 1 and not the number of physical rooms making up the component room.

Comp Rooms. Complementary rooms (rooms attached to reservations having a rate code that is flagged Complimentary).

House Use. House use rooms (rooms attached to reservations having a rate code that is flagged House Use).

Deduct Individual. Individual reservations having a reservation type that is flagged Deduct from inventory.

Non-Deduct Individual. Individual reservations having a reservation type that is not flagged Deduct from inventory.

Deduct Group. Group reservations having a reservation type that is flagged Deduct from inventory.

Non-Deduct Group. Group reservations having a reservation type that is not flagged Deduct from inventory.

Occupancy %. (Total Occupied Rooms / Number of Rooms in Property) x 100).

Room Revenue. Total revenue for this date associated with Lodging transaction codes for deduct, non-deduct, individual, and group reservations.

Average Rate. Total Room Revenue / Number of Occupied rooms.

Departure Rooms. Rooms due out this date. For departures, component rooms count as 1 and not the number of physical rooms making up the component room.

Day Use Rooms. Day Use Rooms for the date.

No Show Rooms. No Show Rooms for the date.

OOO Rooms. Out of Order rooms.

Adults & Children. Total adults and children for all individual and group reservations.

Total Owners. Available when the OVOS_,version number> OPERA Vacation Ownership license is active, indicates the number of Owner reservations for the date.

Total Auth. Users. Available when the OVOS_,version number> OPERA Vacation Ownership license is active, indicates the number of Authorized User reservations for the date.
