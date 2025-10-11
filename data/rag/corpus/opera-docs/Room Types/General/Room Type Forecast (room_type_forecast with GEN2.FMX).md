# Room Type Forecast (room type forecast with GEN2.FMX)

**Topic**: Room Types
**Category**: General
**Source**: Room Types\General\Room Type Forecast (room_type_forecast with GEN2.FMX).md
**Generated**: 2025-10-09T10:55:26.433Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Room Types

---

## Documentation Content

# Room Type Forecast (room_type_forecast with GEN2.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/room_type_forecast_help.htm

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
Room Type Forecast (room_type_forecast with GEN2.FMX)

For each room type, the report details include total physical rooms (total number of rooms configured for the room type), Out of Order rooms, inventory rooms (total rooms available – OOO), total rooms sold (total reserved rooms), and available rooms (available to sell + sell limits set at room type level – total sold).

Note: Generic room types are not included in this report.

Note: Component rooms information is included only if the GENERAL > COMPONENT ROOMS application function is set to Y. The OOO column will show blank for component room types because the capability does not exist to put a component room Out of Order.
Filter

Room Class. Filters on specific Room Classes. Only includes reservations that are made for a room type that is in the selected room class. Available when the GENERAL > ROOM CLASS application function is set to Y.

Room Type. Filters on specific room types.
Include

Available to Sell Only. Select this check box to report only on room types for which availability is greater than 0. Room types with a POSITIVE number of available rooms are displayed on the report when this check box is selected. Available when the ROOMS MANAGEMENT > OUT OF ORDER application function is set to N. When set to Y, the check box is labeled OOO Rooms Sell Only.

Non Deduct. Select this check box to include reservations with a non-deduct status.

Overbooking. Select this check box to show the overbooking level for each individual room type. The report will display a blank in this column on the report for component room types, as overbooking levels can't be configured for them. Available when the ROOMS MANAGEMENT > OVERBOOKING application function is set to Y.

Note: The Daily Totals and the report Grand Total include all room types configured for the property, regardless of the Room Class and Room Type filter selections. This is consistent with the Detailed Availability Report.

Note: The Daily Totals and the report Grand Total might not tally with the values of the individual room types. This is consistent with the Detailed Availability Report and occurs because the values for component suites are not included in the daily totals; in addition, room type values consider overbooking levels (sell limits) on a room type level, while totals consider sell limits on a house level.
