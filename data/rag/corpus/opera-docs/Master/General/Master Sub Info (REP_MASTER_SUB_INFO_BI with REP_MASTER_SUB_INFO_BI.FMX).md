# Master Sub Info (REP MASTER SUB INFO BI with REP MASTER SUB INFO BI.FMX)

**Topic**: Master
**Category**: General
**Source**: Master\General\Master Sub Info (REP_MASTER_SUB_INFO_BI with REP_MASTER_SUB_INFO_BI.FMX).md
**Generated**: 2025-10-09T10:55:21.650Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Master

---

## Documentation Content

# Master Sub Info (REP_MASTER_SUB_INFO_BI with REP_MASTER_SUB_INFO_BI.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/REP_MASTER_SUB_INFO_BI_help.htm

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
Master Sub Info (REP_MASTER_SUB_INFO_BI with REP_MASTER_SUB_INFO_BI.FMX)

The Master Sub Info report shows a summary of all Blocked Rooms, Picked-Up Rooms, Available Rooms, Rooms on the Master Allocation that have not yet been distributed to any Sub Allocations, and Picked-Up # of Persons for all Master-Sub Allocations and Master-Sub Blocks, per day within the report time period.
Prerequisites

The report is available when one or both of the application functions Blocks > Master Blocks or Blocks > Master Allocations are active.
This report is a BI Publisher report. We do not recommend customizing it.
Report Name = Master Sub Info
File Name = rep_master_sub_info_bi.rtf
Form to run = rep_master_sub_info_bi.fmx
Data Template = rep_master_sub_info_bi.odtSelection Criteria

Property. Available when the OPS_MHT2 license is active. Choose the property for which the master and sub blocks and/or sub allocations in this report should be filtered. If no value is selected, all properties listed in the LOV will be considered.

Stay Dates If no other filter criteria are selected, all master-sub blocks or master-sub allocation, or both, that have at least one stay date within the stay date range will print on the report.

From. (Mandatory) Enter a start date when the report will filter master-sub blocks or master-sub allocation, or both, by allotment date.

To. (Mandatory) Enter an end date when the report will filter master-sub blocks or master-sub allocation, or both, by allotment date.

Master Type

Master Block. Only includes master-sub blocks on the report. (Visible only when the application function Blocks > Master Blocks is active.)

Master Alloc. Only includes master-sub allocations on the report. (Visible only when the application function Blocks > Master Allocations is active.)

Both. Includes both master-sub blocks and master-sub allocations on the report. (Visible when both Master Block and Master Alloc. option buttons are visible.)

Filter

Account. Select the ellipsis button to open the Account Search screen where one or multiple companies or travel agents can be selected. When filtered by account, only those master-sub allocations / blocks linked to the chosen accounts will be displayed.

Master. Select the ellipsis button to open the Business Block Search screen where one or multiple master-sub blocks, master-sub allocations, or both, can be chosen (depending on the option button selected in Block Type).

Sub. (Available if the Master filter if one or multiple master blocks or allocations have been selected.) Select the ellipsis button to open the Business Block Search screen where sub-blocks that are linked to the selected masters display.

Market Segment. Select from the LOV one or multiple market segments that the master and sub blocks, and master and sub allocations are to be filtered by.

Print Summary Only. Select this check box to suppress the room type details and only display the room type total summary.

Report Output

The report is sorted by Master-Block / Master-Allocation block code. The sub-blocks or Sub-allocations within each Master are also sorted by block code.

The main columns contain the:

(Block) Block Code
(Market) Market Code
(Rate) Rate Code
(Rm Type) Room Types
(Days) Dates
Next, the Grand Total and total per day is displayed across all selected master-sub blocks and / or master-sub allocations for the columns; Blocked Rooms, Sold Rooms, Available Rooms, Nett Rooms (the number of rooms left on the master allocation that have not yet been distributed to any sub allocations), and Sold number of persons. This grand total is then split by room type totals in the following rows. All room types that have at least one day inventory across the selected blocks will be listed.

The Total is displayed for a specific master-block or master-allocation per day for the columns, Blocked Rooms, Sold Rooms, Available Rooms, Nett Rooms (the number of rooms left on the master allocation that have not yet been distributed to any sub allocations), and Sold number of persons. This total is then split by room type in the following rows. All room types that have at least one day inventory for this specific master block / allocation or its sub-blocks / allocations will be listed.

The report shows a breakdown of all sub-blocks or sub-allocations underneath a specific master-block or master-allocation. A total line per sub-block or sub-allocation will show totals for the columns, Blocked Rooms, Sold Rooms, Available Rooms, Nett Rooms (the number of rooms left on the master allocation that have not yet been distributed to any sub allocations), and Sold number of persons. This total is then split by room type in the following rows. All room types that have at least one day inventory for this specific sub block / allocation will be listed.
