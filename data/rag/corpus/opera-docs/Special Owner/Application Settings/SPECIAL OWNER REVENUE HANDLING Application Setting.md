# SPECIAL OWNER REVENUE HANDLING Application Setting

**Topic**: Special Owner
**Category**: Application Settings
**Source**: Special Owner\Application Settings\SPECIAL OWNER REVENUE HANDLING Application Setting.md
**Generated**: 2025-10-09T10:55:27.479Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Special Owner

---

## Documentation Content

# SPECIAL OWNER REVENUE HANDLING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/special_owner_revenue_handling_param.htm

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
SPECIAL OWNER REVENUE HANDLING Application Setting

Group.  OWNERSHIP

Type.  Parameter

Application.

OVOS

Description. When active, Owner Account Transactions View will contain additional filters and validations to only allow invoice creation based on the following groups: negative transactions, positive transactions, and Owner Revenue transactions.

Internal Name. SPECIAL_OWNER_REVENUE_HANDLING

Property Determination. When this parameter is set to Y, users will not be allowed to mix owner revenue transactions with fees and charges when moving transactions t the Owner Account Maintenance Invoices & Payments screen. This is regardless of whether the owner revenue transactions are negative or positive adjustments.

Activation / Inactivation Rules. 

Available when the OPV_<version number> Opera Vacation Ownership license is active.

 

This application parameter cannot be activated if the Ownership>Auto Invoice Creation application function is set to Y.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Ownership>Accounts>Owner Accounts>Select an Account>Select button>Owner Account Maintenance Screen Invoices & Payments View/Transactions View

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
