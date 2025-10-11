# ROLLUP TRANSACTIONS Application Setting

**Topic**: Rollup Transactions
**Category**: Application Settings
**Source**: Rollup Transactions\Application Settings\ROLLUP TRANSACTIONS Application Setting.md
**Generated**: 2025-10-09T10:55:26.420Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rollup Transactions

---

## Documentation Content

# ROLLUP TRANSACTIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rollup_yn_param.htm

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
ROLLUP TRANSACTIONS Application Setting

Group.  Cashiering

Type.  Parameter

Application.  PMS

Description.  Show Transactions that were made on the same day with the same Check Number as rolled on the Billing screen. Clicking on the + or - allows the Posting to show as Separate Line Items or consolidated as One Line Item.

Internal Name. ROLLUP_YN

Property Determination. When this function is active, multiple transactions can be combined into a single line item. When a posting is composed of more than one transaction (for example, when tax is automatically generated and added to a food and beverage charge), a separate transaction code may apply to each component, or ‘line item’ of the posting. In these cases, the associated transactions may be ‘rolled up’ displaying a + sign within the transaction code field within the billing screen. Double clicking on this + sign will then display the individual line items that are a part of the posting.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This parameter cannot be set to N when the IFC>Store Check Details By Check Number Only application parameter is set to Y. Trying this will display the message The parameter STORE CHECK DETAILS BY CHECK NUMBER ONLY is active. This parameter cannot be inactivated.

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing

Reservations>Options>Billing

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
