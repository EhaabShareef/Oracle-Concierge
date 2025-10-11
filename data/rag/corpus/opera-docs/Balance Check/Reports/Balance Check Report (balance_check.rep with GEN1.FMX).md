# Balance Check Report (balance check.rep with GEN1.FMX)

**Topic**: Balance Check
**Category**: Reports
**Source**: Balance Check\Reports\Balance Check Report (balance_check.rep with GEN1.FMX).md
**Generated**: 2025-10-09T10:55:14.813Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Balance Check

---

## Documentation Content

# Balance Check Report (balance_check.rep with GEN1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/balance_check_help.htm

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
Balance Check Report (balance_check.rep with GEN1.FMX)

For the selected business date, the Balance Check Report shows the balance/imbalance status of the following OPERA components:

Guest Ledger - Identifies an imbalance between the Guest Ledger columns in the Financial_Transactions table and the Trial_Balance table.
Passerby Ledger - Identifies an imbalance in the Passer By totals in the Guest_Ledger table.
Deposit Ledger - Identifies an imbalance between the Deposit Ledger column in the Financial_Transactions table and the Trial_Balance table.
AR Ledger - Identifies an imbalance between the AR Ledger columns in the Financial_Transactions table and the Trial_Balance table.
Package Ledger - Identifies an imbalance between the Package Ledger columns in the Financial_Transactions table and the Trial_Balance table.
Cashiers - Checks to ensure that all cashiers' transactions are in balance.
Number of guests checked out with a balance - Identifies the number of reservations that have a Checked Out status and folio closed, but still have a balance with the property.
Number of invalid transactions  - Identifies the number of transactions that are not included in one of the ledgers.
Reservations with Package imbalance - Checks the Effective Package Ledger to identify the number of reservations having discrepancy in guest package consumption.
See Imbalance Analysis utility for additional information.
Selection Criteria

Date. Enter the date to run the report for. The date must be earlier than the current business date.
Report Output
