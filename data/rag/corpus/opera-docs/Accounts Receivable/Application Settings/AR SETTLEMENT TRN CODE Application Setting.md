# AR SETTLEMENT TRN CODE Application Setting

**Topic**: Accounts Receivable
**Category**: Application Settings
**Source**: Accounts Receivable\Application Settings\AR SETTLEMENT TRN CODE Application Setting.md
**Generated**: 2025-10-09T10:55:13.416Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR SETTLEMENT TRN CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ar_settle_code_param.htm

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
AR SETTLEMENT TRN CODE Application Setting

Group.  CASHIERING

Type.  Setting

Application. 

PMS

S&C

ORS

Description.  Transaction code to record postings to Accounts Receivable.

Internal Name. AR_SETTLE_CODE

Property Determination. This setting defines the single payment code in the system that will transfer folio balances to Accounts Receivables. Once this code is defined, it can only be used to transfer balances to AR. This transaction code should be activated for Front Desk payments only.

Note: Once this transaction code has been selected and financial transactions exist against it, the AR settlement Trx Code setting cannot be changed or deleted.

Activation / Inactivation Rules. 

<none>

Available Values.

All transaction codes associated to a "Payment" group where "Inter Hotel Sales" = N, "Inter Hotel Payment" = N, "Inter Hotel Deposit" = N,  “Paidout” = N and IFC CC Type (Configuration > Cashiering > Payment Types) is blank on the Payment Types screen. Omitted from the List are also those transaction codes that have been marked as Deposit Payments and transaction  codes that have an AR Account attached.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

ACCOUNTS RECEIVABLE function

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
