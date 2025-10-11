# Routing Details Report (routing details with RES17.FMX)

**Topic**: Routing Details
**Category**: Reports
**Source**: Routing Details\Reports\Routing Details Report (routing_details with RES17.FMX).md
**Generated**: 2025-10-09T10:55:26.682Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Routing Details

---

## Documentation Content

# Routing Details Report (routing_details with RES17.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/routing_details_help.htm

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
Routing Details Report (routing_details with RES17.FMX)

The Routing Details Report displays all reservations that have a comp, room or window routing attached to it. This report can be run for arrival, in-house or both block and individual reservations. A range of dates can be selected for reservations that are either arriving, checked in, checking out, or are already checked out. The Date Range may be filtered by Arrival Dates or Stay Dates.

For comp routing, the report displays the dates of the reservation, the authorizer, dates of the comps, and any notes that may be attached to the comp. Room routings will display the dates of the room routing, the room number and name on the reservation. Window routing will display the window number and the person responsible for payment of the routing.
Selection Criteria
Date Range

Date Range. Enter a From and To Date. The report will return the Arrival Dates or Stay Dates for the date range specified.
Filter

Individual Reservations. Select the check box to display individual reservations in the results.

Block Reservations. Select the check box to include block reservations in the results.

Blocks. The Blocks field is visible when the Block Reservations check box is selected. It is a multi-select LOV that allows you to choose specific block reservations in the report. Only blocks with either stay or arrival dates within the selected date range will be displayed in the LOV for selection.

Reservation Status. Multi Select LOV for filtering on specific reservation statuses.

Routing Types. Multi Select LOV for filtering on specific routing types.

Group By. Company Name, Block Code, Reservation Authorizer

Sort Order. Room Number, Arrival Date, Guest Name, Company Name, Block Code, Reservation Authorizer
