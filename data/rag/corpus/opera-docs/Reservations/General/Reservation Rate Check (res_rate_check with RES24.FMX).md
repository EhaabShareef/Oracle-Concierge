# Reservation Rate Check (res rate check with RES24.FMX)

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Rate Check (res_rate_check with RES24.FMX).md
**Generated**: 2025-10-09T10:55:25.797Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Rate Check (res_rate_check with RES24.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/res_rate_check_help.htm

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
Reservation Rate Check (res_rate_check with RES24.FMX)

The Reservation Rate Check report compares the price charged on the reservation versus the price setup on the Rate Detail for that room type stored in the RTC field for the business date in which the report was ran. The report looks at the total price being charged including all shares to determine if the reservation should be highlighted as a variance. Reservations without a rate code are not included on the report because there will be no variance to report against.
Selection Criteria
Date

Stay Date. Enter or select the calendar button to choose the stay date for the report.
Filter

Reservation Status. LOV to filter by specific reservation statuses in the report.
Include

Individuals. Displays individual reservations.

Blocks. Displays block reservations. When the check box is selected, a drop-down list displays where specific blocks can be selected. Only Blocks that have a stay date during the selected Date are available for selection in the list of values.

Pseudo Rooms. Displays Pseudo Rooms in the report.

With a Variance Only. Displays only reservations with a variance in the report.

Fixed Rate Only. Displays only reservations which have the Fixed Rate check box selected on the reservation.

Only Share Reservations. Displays only Share reservations. Available when the RESERVATIONS > SHARES application function is active.
Calculation

Consider Packages Attached to Reservations. Select to include inclusive packages attached to the reservation in the rate amount calculation. Packages set at the rate code/detail level will not be included, as well as packages configured as Add to Rate.

Note: Prices and allowances displayed for packages will be the price and allowance from the configuration of the package when it was attached to the reservation. Since the package price and allowance is stored at the reservation level, package prices and allowances can be different from reservation to reservation and from within the Package configuration to the reservation.

Consider Share Reservations. Select to consider all sharers that are sharing a room on the day selected and calculate the rate code amount accordingly.
Display

Notes. Displays any notes associated to the reservation. When the check box is selected, a multi-select drop down list field is displayed to select specific types of note types to display on the report.

Include Internal Notes. Displayed when the Notes check box is selected, select to display any internal notes that may be attached to the reservation.

Packages. Displays the packages associated to the reservations.

Routing Instructions. Displays the routing instructions attached to the reservation. This is available when the Cashiering > Routing is set to Y.

Fixed Charges. Displays the Fixed Charges that apply to the reservation. This is available when the Cashiering > Fixed Charges is set to Y.

Discount Reasons. Displays the discount reasons that may be associated to the reservation. This is available when the RESERVATIONS > RESERVATION DISCOUNTS application function is set to Y.

Share Names. Displays any share names that may be associated to the reservation. This is available when the RESERVATIONS > SHARES application function is set to Y.

Alerts. Displays any alerts that may be attached to the reservation. This is available when the RESERVATIONS > ALERTS application function is set to Y.

Sort Order. Room No. (default), Guest Name, Rate Code, Block Code, Room Type, and Share.
Report Output

The following columns are included on the report:

Room No
Name
Arrival
Departure
Nights
Adults
Children
CRS No (displays if RTA is active)
Block Code
Room Type
RTC
Rate Code
Rate Code Amount (if RTA is active, this changes to Total Rate, which is shown on only one share reservation - internally determined primary reservation)
Note: For the Rate Code Amt, a check is not done to determine if the BAR rate code is open or closed during this day; the rate amount is calculated for all BAR rates, and the lowest is used. All filters such as rate category, rate status, etc., are not applicable to the BAR rates.

Rate Amount
Variance
Pay Method
Reservation Status
Fixed Rate
Market Code
Rate Header
Reservation packages
Discount Reason
Fixed Charges
