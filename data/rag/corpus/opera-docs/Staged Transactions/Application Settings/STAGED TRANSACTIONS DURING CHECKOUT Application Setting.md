# STAGED TRANSACTIONS DURING CHECKOUT Application Setting

**Topic**: Staged Transactions
**Category**: Application Settings
**Source**: Staged Transactions\Application Settings\STAGED TRANSACTIONS DURING CHECKOUT Application Setting.md
**Generated**: 2025-10-09T10:55:27.531Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Staged Transactions

---

## Documentation Content

# STAGED TRANSACTIONS DURING CHECKOUT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/staged_trx_during_checkout_param.htm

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
STAGED TRANSACTIONS DURING CHECKOUT Application Setting

Group.  COMP ACCOUNTING

Type.  Setting

Application.  PMS

Description.  Defines the behavior, when staged transactions exist on a comp window and the guest is in the process of a checkout

Internal Name. STAGED_TRX_DURING_CHECKOUT

Property Determination. When a guest is being checked out, what should OPERA do with the charges that have not been approved? If the transactions have been staged (that is, not approved), this setting determines have the system handles the check out.

Activation / Inactivation Rules. 

<none>

Available Values.

ALLOW (Allow checkout with staged transactions) The checkout will continue and the transactions that have been stages will remain on the comp windows.

 

STOP (Stop checkout)

 

MOVE (Move staged transactions to guest folio and continue with checkout) Staged transactions will be moved to window 1 of the guest’s billing screen. The transactions will be handled in the same was as other transactions in that window.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

OPX_GA2

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing>Select Guest>Check Out

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
