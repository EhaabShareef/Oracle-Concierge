# Revenue Pooling Application Functions and Settings

**Topic**: Revenue
**Category**: General
**Source**: Revenue\General\Revenue Pooling Application Functions and Settings.md
**Generated**: 2025-10-09T10:55:26.311Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Revenue

---

## Documentation Content

# Revenue Pooling Application Functions and Settings

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/strata_style_management_application_functions_and_settings.htm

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
Revenue Pooling Application Functions and Settings

Prior to using the Revenue Pooling Functionality, several functions, parameters, and settings must be applied in OPERA. To apply the functions, parameters, and settings, select Setup>Application Settings. The Application Settings screen appears.

Note: You screen may appear different than the screen above.
Enabling the Functions

Both the Reserve Accounting and Revenue Pooling functions must be enabled so that the money is routed the appropriate accounts. To activate these functions, select the Ownership group, and then select the Functions option button. Place your cursor on the Reserve Accounting function, and select the Edit button. The Parameter - EDIT screen appears.

Type Y in the Value field, then select the OK button. Repeat the steps for the Revenue Pooling application function.
Enabling the Parameters

The Hold AR parameter must be activated so that at checkout transactions that are marked as a direct bill will add to the total shown during the course of the active/open period, however, will be subtracted and held over if payment is not received in that open period. These will be applied to the revenue split for the current open revenue pooling period that payment is made for in the AR module in OPERA.

To activate the Hold AR parameter, select the Ownership group, and then select the Parameters option button. Place your cursor on the Hold AR Revenue parameter, and select the Edit button. The Parameter - EDIT screen appears.

Type Y in the Value field, then select the OK button.

See Also

Revenue Pooling Flow Chart
Assigning Unit Elements to a Contract
Revenue Pools
Reserve Accounts
Understanding How Points are Calculated
Understanding How Revenue is Calculated
Understanding How Fees are Calculated
Revenue Pool Account Statements
Reserve Account Statements
