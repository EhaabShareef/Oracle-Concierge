# Block Forecast (blk forecast with GRP5.FMX)

**Topic**: Block
**Category**: General
**Source**: Block\General\Block Forecast (blk_forecast with GRP5.FMX).md
**Generated**: 2025-10-09T10:55:15.141Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Forecast (blk_forecast with GRP5.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/blk_forecast_help.htm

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
Block Forecast (blk_forecast with GRP5.FMX)

Reservations Agents or Sales Managers wanting to determine the current status of Blocks that have been created in the application should use the Block Forecast Report. The report can be printed for a Forecast of current status, picked up, contracted, or how many rooms are still available. They can then contact the group coordinator and ask for a booking commitment or a release of the blocked rooms.
Selection Criteria
Filter

Room Class. Multi Select LOV for filtering on specific Room Classes. The Room Class filter is only displayed when the General>Room Class application function is set to Y.

Room Type. Multi Select LOV for filtering on specific Room Types. Only include those Reservations that have the selected Room Types attached to the Reservation.

Block Status. Multi Select LOV for filtering on specific Block Statuses.

Rooms Owner. Available when the application function General>Owner is set to Y, select the LOV to filter the report by a specific Business Block Rooms Owner or leave the filter blank to include all business block owners in the report output. The column for Rooms Owner on the report will display the primary owner on the business block.

Include Catering Only Blocks. Available when the OPS_<version number> Opera Sales & Catering license is active, select the check box to include catering only blocks in the results. If the check box is left unselected, then only blocks with rooms will display on the report.

Display Net Rate / Revenue. Available only when the Current or Pickup button is selected in the Forecast section, select the checkbox to display the Net Rate & Revenue for the Pickup or Current forecast blocks. When the Current button is selected as well as this checkbox, the revenue amounts displayed will match the Booked Revenue shown on the block header.  When the Pickup button is selected as well as this checkbox, the revenue amounts displayed will match the Picked-Up Revenue shown on the block header.
Forecast

Current. Select to display blocks with a forecast of current status.

Pickup. Select to display blocks with a forecast of picked up.

Contract. Select to display blocks that have been contracted.

Available. Select to display how many rooms are still available.

Sort Order. Block Code, Block Name, Rate Code, Reservation Type, Start Date, Block Status, Rooms Owner (when the General>Owner application function is set to Y).
