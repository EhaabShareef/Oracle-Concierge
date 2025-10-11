# Block Status Change Snapshot (REP BOOK STATUS SNAPSHOT.REP with EXPORT BOOKING STATUS SNAPSHOT.FMX)

**Topic**: Block
**Category**: General
**Source**: Block\General\Block Status Change Snapshot (REP_BOOK_STATUS_SNAPSHOT.REP with EXPORT_BOOKING_STATUS_SNAPSHOT.FMX).md
**Generated**: 2025-10-09T10:55:15.161Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Status Change Snapshot (REP_BOOK_STATUS_SNAPSHOT.REP with EXPORT_BOOKING_STATUS_SNAPSHOT.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_book_status_snapshot_help.htm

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
Block Status Change Snapshot (REP_BOOK_STATUS_SNAPSHOT.REP with EXPORT_BOOKING_STATUS_SNAPSHOT.FMX)

With the Block Status Change Snapshot, Room Night and Revenue figures are captured at the point of each status change and updated the BOOKING STATUS CHANGES table. These figures can be viewed on the Production Changes - Status screen, printed as a report (in delimited format) or it can be exported using the Booking Status Snapshot Export.

This report can be filtered by: Property, Arrival Date Range, Block Status, Status Change Range, Prior Status, Lead Source, or Owner.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Property. Select the properties for which this report is to be run.

Arrival Date Range. Select an arrival date range to filter this report by.

Block Status. Select  Block Statuses to filter this report by.

Status Change Range. Select a date range during which the Block's status would have changed.

Prior Status. Select prior Block Statuses to filter this report by.

Lead Source. Select Lead Sources to filter this report by.

Owner. Select Primary Rooms Owners to filter this report by.
Report Output

This report is ordered from left to right with the following data; Property Code, Block Id, Block Code, Primary Rooms Owner, Lead Source, Market Code, Arrival Date, Departure Date, Prior Status, Status, Status Change Date, Account Name, Account, Account City, Account State, Account Country, Company Contact Name, Company Contact Address1, Company Contact Address2, Company Contact City, Company Contact Zipcode, Company Contact State, Company Contact Country, Company Contact Phone, Company Contact Email, Block Name, Agent Name, Agent City, Agent State, Agent Country, Agent Contact Name, Agent Contact City, Agent Contact State, Agent Contact Country, Total Contract Rooms, Average Contract Rate, Total Status Rooms, Total Room Nights, Average Rate and Total Pickup.

Travel Agent Account fields are displayed according to the following profile type hierarchy:

If a Travel Agent Account is attached to the business block, the Travel Agent Account information is displayed.

If a Travel Agent Account is not attached to the business block, and a Source Account is attached, the Source Account information is displayed.

Travel Agent Contact fields are displayed according to the following profile type hierarchy:

If a Travel Agent Contact is attached to the business block, the Travel Agent Contact information is displayed.

If a Travel Agent Contact is not attached to the business block, and a Source Contact is attached, the Source Contact information is displayed.
