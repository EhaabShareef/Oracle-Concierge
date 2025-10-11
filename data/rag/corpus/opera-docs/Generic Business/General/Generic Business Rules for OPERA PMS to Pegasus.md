# Generic Business Rules for OPERA PMS to Pegasus

**Topic**: Generic Business
**Category**: General
**Source**: Generic Business\General\Generic Business Rules for OPERA PMS to Pegasus.md
**Generated**: 2025-10-09T10:55:19.991Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Generic Business

---

## Documentation Content

# Generic Business Rules for OPERA PMS to Pegasus

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gen_bus_rules_for_opera_pms_to_pegasus.htm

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
Generic Business Rules for OPERA PMS to Pegasus

Upgraded Reservation Handling

Existing reservation that has the RTC (Room to Charge) field populated specifying the original booking has been upgraded.

Scenario 1:  When a modification comes down from the CRS and the room type in the message is exactly the same as the original reservation found in PMS, OXI will not update the RTC (room to charge) room type.  OXI will only apply changes to those fields that need to be updated.

Scenario 2:  When a modification comes down from the CRS and the message contains a room type that is different than the original booking found in PMS, OXI will update the room type and RTC fields with the new room type. So the change will be reflected as a non-upgraded booking.

Handling for Multiple Rooms for a Single Reservation Record

The handling of reservations with multiple rooms can be booked in the CRS and/or the PMS without the need to limit reservations to 1 room only. This does NOT accommodate general support for multiple accommodation segments.

OXI will count the accommodation segments from Pegasus. See, Generic Business Rules for OPERA PMS from Pegasus, for more details.
OXI will process the number of accommodation segments as number of rooms.
OXI will return the number of rooms as repeated accommodation segments to Pegasus.
Neither address information nor their respective pipes (extracted segments and full messages are attached for comparison) are included in the repeated segments. All other elements are copied from the first BSEG built.

When building the accommodation segments to be sent to Pegasus, repeat the accommodation segment as many times as there are rooms on the reservation, and compute:

Each repeated Segment's number is increased by +1 (Seg1 starting with SEG1)
Each repeated GSS's number is increased by +1 (Seg1 starting with GSS0)
