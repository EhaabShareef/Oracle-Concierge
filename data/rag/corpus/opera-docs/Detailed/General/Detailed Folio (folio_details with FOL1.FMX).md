# Detailed Folio (folio details with FOL1.FMX)

**Topic**: Detailed
**Category**: General
**Source**: Detailed\General\Detailed Folio (folio_details with FOL1.FMX).md
**Generated**: 2025-10-09T10:55:18.212Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Detailed

---

## Documentation Content

# Detailed Folio (folio_details with FOL1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/folio_details_help.htm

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
Detailed Folio (folio_details with FOL1.FMX)

This report shows all amounts posted to a guest folio for the specified date as well as a summary of all folios generated.

The report selects from the following tables/views:

FOLIO_TAX

FINANCIAL_TRANSACTIONS

TRX$_CODES (transaction code configuration)

NAME_VIEW

Driving table is FOLIO_TAX. FINANCIAL_TRANSACTIONS is joined to FOLIO_TAX through bill_no, folio_no and folio_type. It only selects columns from FINANCIAL_TRANSACTIONS where either guest_account_debit, guest_account_credit, dep_led_debit or dep_led_credit is not null.
Selection Criteria

From Date. Manually enter, or select the Calendar button to choose, the beginning date for the date range used in the results of the report.

To Date. Manually enter, or select the Calendar button to choose, the ending date for the date range used in the results of the report.

Folio Type.  The option only displays if at least one of the CASHIERING>FISCAL FOLIO PRINTING application parameter or CASHIERING>CREDIT BILL application parameters is set to Y.

Note: The CASHIERING>VIEW CASH TRANSACTIONS ON REPORTS permission must be granted in order to include information for transaction codes configured for cash payment types.
Report Output

Note: The report excludes transactions that have a 0 (zero) Credit or Debit value, and transactions for which both Credit and Debit are null.
