# Tax Report (tax report with TAX1.FMX)

**Topic**: Taxes
**Category**: Reports
**Source**: Taxes\Reports\Tax Report (tax_report with TAX1.FMX).md
**Generated**: 2025-10-09T10:55:27.939Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Taxes

---

## Documentation Content

# Tax Report (tax_report with TAX1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/tax_report_help.htm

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
Tax Report (tax_report with TAX1.FMX)

The Tax Report was created to adhere to legal reporting requirements in Belgium. However, the report was created to only use Belgium requirements when the country field is configured to Belgium in the Property Details setup. The report can therefore be used by anyone, regardless of the Country.

The output contains the total amounts posted to a Company/Travel Agent/Source/Group Profile. The report output will display the Sequence Number, Tax Number, Net Amount and Tax amount posted to a Company, Travel Agents, Source, or Group Profiles. If there are any transfers of charges, then the target account will have the charges displayed.
Selection Criteria

Date Range. Select a date range to display. It must be equal to or less than current Business Date.

Minimum Revenue. Select the minimum amount of revenue that was posted to the AR Account.

Country. Select a single country or all countries attached to the Profile for the AR Account.

Include Guests with no VAT Number. When checked, the report displays all guest accounts. Only Company, Travel Agent, Source and Group Profiles can have a VAT number assigned.
