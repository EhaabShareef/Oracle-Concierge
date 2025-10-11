# Payment Tax Invoices (fin payment tax with CAS10.FMX)

**Topic**: Payment
**Category**: General
**Source**: Payment\General\Payment Tax Invoices (fin_payment_tax with CAS10.FMX).md
**Generated**: 2025-10-09T10:55:23.851Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Payment

---

## Documentation Content

# Payment Tax Invoices (fin_payment_tax with CAS10.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/fin_payment_tax_help.htm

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
Payment Tax Invoices (fin_payment_tax with CAS10.FMX)

When generating a payment receipt, the sample_payment_tax must be configured and used. This will then store the information needed for the Payment Tax Invoices to display the appropriate information. Using sample_payment does not calculate or print a payment receipt with taxes.

The calculated tax on the report output is based on the first (numeric) transaction code in configuration. If there is not tax configured on that transaction code, then 7% is used.
Selection Criteria
Date Range

From Date. Manually enter, or select the calendar button to choose, the beginning date for the postings.

To Date. Manually enter, or select the calendar button to choose, the ending date for the postings.
Filter

Cashier No. Enter a comma separated list of cashier codes, or select the down arrow to choose cashiers to include in the report.

Payment Type. Enter a payment type or select the down arrow to choose a payment type to include in the report.

Sort Order.  Alphabetical or Tax Invoice No.

Note: The Interhotel VAT Amount column is available on the Payment Tax report when the OPP_MHT3 add-on license code is active. This column shows VATs attributed to cross-property posting.
