# Business Block Total Spend Report (REP BUSBLOCK SPEND.REP with REP BUSBLOCK SPEND.FMX)

**Topic**: Business Blocks
**Category**: Reports
**Source**: Business Blocks\Reports\Business Block Total Spend Report (REP_BUSBLOCK_SPEND.REP with REP_BUSBLOCK_SPEND.FMX).md
**Generated**: 2025-10-09T10:55:15.394Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Blocks

---

## Documentation Content

# Business Block Total Spend Report (REP_BUSBLOCK_SPEND.REP with REP_BUSBLOCK_SPEND.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/REP_BUSBLOCK_SPEND_help_1.htm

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
Business Block Total Spend Report (REP_BUSBLOCK_SPEND.REP with REP_BUSBLOCK_SPEND.FMX)

The Business Block Total Spend Report displays the total spent for a group (e.g., business block) that includes all revenues posted to any reservations linked to the block code.  This report will give a summary similar to the summary screen on a business block in granular detail by showing revenues broken-down to the Transaction Code 'sub-group' level.

Note: This report requires that the user be granted the BLOCK PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria

Arrival Date From/To. Enter an Arrival Date range to filter business blocks for this report.

Transaction Date From/To. Enter a Transaction Date range to filter business blocks for this report.

Property. Select the properties to filter this report by.

Status. Select statuses to filter business blocks for this report.

Business Block. Opens the Business Block Search screen. Select business blocks to print on this report.

Display all Trx. Code Groups.  If this option is selected, then all Transaction Code Groups will print on this report, even if they have no postings to them for the selected business blocks. If this option is not selected, then only the Transaction Code Groups with postings for the selected business blocks will print.

Display all Trx. Code Sub-Groups. If this option is selected, then all Transaction Code Sub-Groups will print on this report, even if they have no postings to them for the selected business blocks. If this option is not selected, then only the Transaction Code Sub-Groups with postings for the selected business blocks will print.

Include Event Summary Revenue. If this option is selected, then print the Event Revenue Type breakdown on the right side of this report. If this option is not selected, the Event Revenue Type breakdown will not print. The figures which print in the Event Revenue Summary are determined by the transaction codes linked to the event revenue type as configured in Revenue Type Cross Reference. The revenue will be reported based on the posted transaction code and the revenue type it maps to.

Combine Revenue. This option is mutually exclusive with the Revenue Grouped by Booking option, meaning that only one of them can be selected. If this option is selected, then the revenues for all selected business blocks will be combined into a single report. The selected header information will print for each business block selected, followed by the summary revenue info.

Revenue Grouped by Booking. This option is mutually exclusive with the Revenue Grouped by Booking option, meaning that only one of them can be selected. If this option is selected, then each of the selected business blocks will print separately with a page break in between and a summary section will print the totals for all the selected business blocks.

Print as Posted. When this flag is checked, the report will NOT calculate net values for generates that are configured as included in the appropriate transaction codes.  For example, if 10% tax is included in $2000.00 Banquet Food revenue, the report will print 2000.00 instead of 1818.181818 as it would when the flag is not checked. If the Print as Posted flag is NOT checked, the report will print six decimal figures for all values, in order to not create rounding differences.

Currency. Select the currency in which the revenues on this report will display.
Report Data

This report example uses the Revenue Grouped by Booking option and contains the following information: For Each Business Block - Business Block ID, Block Code, Arrival Date, Departure Date, Business Block Name, Account Name, Contact Name, Contact Phone, Total Rooms, Total Guests, Total Spend, and Total Payments. For Revenue Details (All Revenue) - dependent on the filter options Display all Trx. Code Groups and Display all Trx. Code Sub-Groups this section contains all selected summary info. For example, Food and Beverage, Miscellaneous, Room and Tax. The next section prints the Event Revenue Summary which will print for any booking that has posted event revenue when the flag Include Event Summary Revenue is checked on the report form.
