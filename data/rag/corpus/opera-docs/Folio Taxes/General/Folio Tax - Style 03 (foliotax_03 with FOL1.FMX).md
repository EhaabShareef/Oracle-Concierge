# Folio Tax - Style 03 (foliotax 03 with FOL1.FMX)

**Topic**: Folio Taxes
**Category**: General
**Source**: Folio Taxes\General\Folio Tax - Style 03 (foliotax_03 with FOL1.FMX).md
**Generated**: 2025-10-09T10:55:19.564Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Folio Taxes

---

## Documentation Content

# Folio Tax - Style 03 (foliotax_03 with FOL1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/foliotax_03_help.htm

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
Folio Tax - Style 03 (foliotax_03 with FOL1.FMX)

This report was developed to meet reporting requirements for properties located in Portugal.

The intent is to display the breakdown of VAT Tax that was posted on each reservation for a specified date range.

The report will NOT refer to the Cashiering>Reports Tax Buckets application setting. If there are net/ tax amounts in all the 20 buckets then report will include all the 1-20 tax and net buckets irrespective of what is selected in the setting. It will not include the net / tax groups for which values do not exist.

Note: To save paper the report will print only those tax groups (1 to 10) that were actually used in the requested time frame.

The report selects from the following tables/views:

FOLIO_TAX

NUMBER_SCALE (this table has one column (n) and contains all numbers from 1 to 10000)

NAME_VIEW
FOL1.FMX Selection Criteria
Date Range

From Date. Manually enter, or select the Calendar button to choose, the beginning date for the date range used in the results of the report.

To Date. Manually enter, or select the Calendar button to choose, the ending date for the date range used in the results of the report.

Sort Order. Chronological, Folio No., Room
