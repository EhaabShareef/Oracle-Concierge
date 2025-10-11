# Detailed Checkout Report (detailed checkout with REV1.FMX)

**Topic**: Detailed
**Category**: Reports
**Source**: Detailed\Reports\Detailed Checkout Report (detailed_checkout with REV1.FMX).md
**Generated**: 2025-10-09T10:55:18.221Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Detailed

---

## Documentation Content

# Detailed Checkout Report (detailed_checkout with REV1.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/detailed_checkout_help.htm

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
Detailed Checkout Report (detailed_checkout with REV1.FMX)

Use this report to display the total accumulated charges for the "DEFAULT" revenue bucket type Configuration>Cashiering>Revenue Buckets>Bucket Codes. The report output breaks down the total charges attached to the transaction codes that have been attached to each revenue bucket and then displays a total of all charges for the guest’s stay. You can filter to display only Airline memberships or Loyalty memberships.
Selection Criteria
Date Range

From Date. Defaults to the Business Date. You can choose any date less than or equal to the Business Date. Only those guests who have departed are displayed.

To Date. Defaults to the Business Date. You can choose any date less than or equal to the Business date.
Filter

Revenue Buckets. The list of values is configured in Configuration>Cashiering>Revenue Buckets>Bucket Codes for the "DEFAULT" bucket type. You can choose to filter on all, one, or several Revenue Bucket Codes.

Airline Members. If checked, the report output displays only those guests who have departed in the date range specified and who have an Airline Membership attached to the Reservation. Membership Type and Membership Level are available when this option is selected.

Loyalty Members. If checked, the report output displays only those guests who have departed in the date range specified and who have a Loyalty Membership attached to the Reservation. Membership Type and Membership Level are available when this option is selected.

Membership Type. Select to display only those guests who have departed with a specific Membership Type.

Membership Level. Select a specific level, to further filter on departed guests. You cannot select a Member level unless they have specified a Member Type, as not all memberships have levels.

Alternate Name. When the General>Alternate Name application function is active, select the check box to display the guests alternate name associated to the reservation that has checked out.
