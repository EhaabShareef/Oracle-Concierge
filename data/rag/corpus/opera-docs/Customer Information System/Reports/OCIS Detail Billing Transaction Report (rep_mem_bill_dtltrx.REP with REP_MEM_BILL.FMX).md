# OCIS Detail Billing Transaction Report (rep mem bill dtltrx.REP with REP MEM BILL.FMX)

**Topic**: Customer Information System
**Category**: Reports
**Source**: Customer Information System\Reports\OCIS Detail Billing Transaction Report (rep_mem_bill_dtltrx.REP with REP_MEM_BILL.FMX).md
**Generated**: 2025-10-09T10:55:17.568Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Customer Information System

---

## Documentation Content

# OCIS Detail Billing Transaction Report (rep_mem_bill_dtltrx.REP with REP_MEM_BILL.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_mem_bill_dtltrx_help.htm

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
OCIS Detail Billing Transaction Report (rep_mem_bill_dtltrx.REP with REP_MEM_BILL.FMX)

The OCIS Detail Billing Transaction Report displays the billing transactions for a membership type within a defined date range. Properties can be selected to filter the information displayed in the report output. If properties are not selected, all properties in which there are billing transactions for the membership type will be displayed in the report. A billing group can also be selected to further filter report information. It is required that a date range and membership type are selected before running the report.

Note: This report is dependent on membership billing groups being configured and associated with membership transactions for the correct billing information to display (see Membership Billing Groups).
Selection Criteria
Property

Property. Select the down arrow and choose properties from the list of values. These are the properties in which the membership transactions took place.
Date Range

From Date. (required) Select the calendar button and choose a start date for the date range.

To Date. (required) Select the calendar button and choose an end date for the date range.
Filter

Mem. Type. (required) Select the down arrow and choose a membership type. This will filter the report output to only display transactions for the selected membership type.

Billing Group. Select the down arrow and choose one or more billing groups (Adjustments, Transfers, Award Upgrades, etc.) for the membership transactions.

Rec. Type. Select the down arrow and choose a record type for the transaction. The available options are All, Adjustments, or Points.

Group By. Select the down arrow and choose a grouping option for the membership billing transactions. The available grouping options are Billing Party or Property.
Report Output

This report displays a member's total points for a transaction type (transfers, adjustments, etc.), the membership number, tier level, member name on card, transaction type, billing group, and the points value in the local currency.
