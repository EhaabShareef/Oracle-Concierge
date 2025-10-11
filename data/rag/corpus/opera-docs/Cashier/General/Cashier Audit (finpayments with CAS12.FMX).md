# Cashier Audit (finpayments with CAS12.FMX)

**Topic**: Cashier
**Category**: General
**Source**: Cashier\General\Cashier Audit (finpayments with CAS12.FMX).md
**Generated**: 2025-10-09T10:55:15.729Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cashier

---

## Documentation Content

# Cashier Audit (finpayments with CAS12.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/finpayments_help.htm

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
Cashier Audit (finpayments with CAS12.FMX)

The Cashier Audit will display all Payments that have been posted for the selected Business Date. The user can filter on specific Cashiers and Payment Transaction Codes. Money taken in will display with a negative (-) sign in front of the amount and money paid out will display as a positive amount on the report.

Note:  The finpayments report will reflect any Money Exchange ‘From’ the General Cashier. This means the finpayments report will NOT balance to the findeptcodes, finjrnlbytrans, or finjrnlbytrans2 reports if any monies have been given to a Cashier from the General Cashier.
Selection Criteria
Filter

Date. Enter the business date of the Payments or use the Calendar tool to select the date. The date must be less than or equal to the business date.

Cashier. Multi Select LOV of all Cashiers. The report will include only the payments posted by the selected cashiers.

Transaction Code. Multi Select LOV of all Transaction Codes that have been configured as Payments. The report will include only the selected Transaction Codes.

Note: The Cashiering>View Cash Transactions on Reports permission must be granted in order to select transaction codes configured for cash payment types.

Group By. Select from: Cashier, Transaction Code.
