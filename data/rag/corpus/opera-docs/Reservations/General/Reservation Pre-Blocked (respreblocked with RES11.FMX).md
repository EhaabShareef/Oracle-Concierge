# Reservation Pre-Blocked (respreblocked with RES11.FMX)

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Pre-Blocked (respreblocked with RES11.FMX).md
**Generated**: 2025-10-09T10:55:25.792Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Pre-Blocked (respreblocked with RES11.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/respreblocked_help.htm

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
Reservation Pre-Blocked (respreblocked with RES11.FMX)

The Reservation Pre-Blocked Report allows the user to determine what room assignments have been made, then to see the Front Office status of the room and the housekeeping status. This is useful when run for the current business date as the front desk can keep track of the room status and make a room blocking change when necessary. The information on the report includes the guest’s ETA, thus allowing the front desk to track if the room will be ready upon the anticipated arrival.

As this report does not display guest preferences, it should not be used for attempting to match a room block with a guest request; we would recommend using the res_detail to ascertain guest needs and block rooms appropriately.
Selection Criteria
Date Range

Date Range. Select a From Date and To Date to display reservations whose arrival date falls within the selected date range.
Filter

Room Class. Multi Select LOV for filtering on specific Room Classes. Only include Reservations that are made for the selected Room Class. Available when the General > Room Class application function is active.

Room Type. Multi-select LOV for filtering for reservations that arrive for a specific room type.

Membership Type. Multi-select LOV for filtering arrival reservations that have a specific membership type associated to them. Inactive membership types are not included in the list of membership types.
Include

Pseudo Rooms. Include reservations made for a Room type configured as a Pseudo Room.

VIP Only. Only include those reservations that have a VIP Code attached to the primary Profile. Available when the Profiles > VIP application function is set to Y.

Individual. Include individual reservations.

Block Code. Multi-select LOV for filtering on reservations belonging to a specific block. The LOV will display all blocks that fall within the selected date range.

Preblocked Only. Only display reservations that have been assigned a room.

Promotions. Include the Promotions that are attached to the Reservation. Displayed when the Rates > Promotions application function is set to Y.

Sort Order. Alphabetical, Reservation Type, Room, Room Class, VIP (available when the Profiles > VIP application function is set to Y).
Report Output

For the number of rooms in the case of shares, the room count will be displayed on the reservation that was made first, and other shares will have a 0 count. The total for this column will match the Total Rooms on the report.

The display of the VIP and Source columns will be dependent on the Profiles > VIP and Profiles > Source application functions.
