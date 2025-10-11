# Authorizer Limits

**Topic**: Authorizer Limits
**Category**: General
**Source**: Authorizer Limits\General\Authorizer Limits.md
**Generated**: 2025-10-09T10:55:14.515Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Authorizer Limits

---

## Documentation Content

# Authorizer Limits

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gaming_authorizer_limits.htm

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
Authorizer Limits

The Authorizer Limits screen provides a way for comp transaction authorizers and other staff members to monitor the comp amounts awarded each day. For any specific date, the screen shows a list of authorizers, the per-day ceiling on the value of comp transaction routings each of them can authorize, and the actual amount they have authorized. By default, information for the current date is displayed for all authorizers; however, you can filter the list by date and by authorizer.

By highlighting an authorizer and selecting the Detail button, you can see the specific routing instructions that the authorizer has set up for that day, the approval limit set for the authorizer for that transaction routing instruction, and the actual amount the authorizer has approved for that transaction routing instruction.

To access the Authorizer Limits screen, select Comp Accounting > Authorizer Limits. (This screen is available when the Comp Accounting license (OPP_GCA) is active.)
Authorizer Limits Screen Search Criteria

From Date/To Date. The date range to display information. Use the calendar tools to select a date, or you can enter dates manually. The default is the current business date.

Authorizer. Select the down arrow to display a list of authorizers. Select the authorizer whose information you want to view. Leave this field blank to see information for all authorizers. (This is the default.)
Authorizer Limits Screen Fields

Date. The date for which information is displayed.

Authorizer. The OPERA user name belonging to the authorizer.

Credit Limit. Total amount this authorizer can comp per day. This value is set  in authorizer configuration (System Configuration > Comp Accounting > Authorizers).

Actual. The total amount of the authorizer's per-day credit limit represented by the comp transactions approved on this date.

Authorizer Limit Details

To display the Authorizer Limit Details screen, highlight an authorizer on the Authorizer Limits screen and select the Detail button. The Authorizer Limit Details screen appears. This screen shows information related to the specific transaction routing instructions approved by the authorizer on the selected date.

Routing Instructions. The transaction codes and/or routing codes comped by the authorizer.

Credit Limit. The per-day credit limit set for the authorizer for this routing instruction.

Actual. The total amount of the authorizer's per-day credit limit represented by this routing instruction.

Total. At the bottom of the screen is the authorizer's total per-day credit limit for the transaction codes and routing codes listed, and the total amount of the authorizer's credit limit comped by the routing instructions displayed on the grid.

See Also

Transaction Routing
Authorizer Setup
