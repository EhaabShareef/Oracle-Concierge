# DUAL CURRENCY Application Setting

**Topic**: Dual Currency
**Category**: Application Settings
**Source**: Dual Currency\Application Settings\DUAL CURRENCY Application Setting.md
**Generated**: 2025-10-09T10:55:18.394Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Dual Currency

---

## Documentation Content

# DUAL CURRENCY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/dual_currency_param.htm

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
DUAL CURRENCY Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  When the guest pays in the same currency as the rate code (the "contract currency"), OPERA will take the exchange rate specified for that rate code, on a daily basis or as specified by the rate code Exchange Type, for calculation of the total amount to pay. When viewing the folio in the contract currency, the exchange rate from the rate code is used for packages that are included in the rate but which are configured in local currency.

Internal Name. DUAL_CURRENCY

Property Determination.

Activation / Inactivation Rules. 

This parameter is only available if the Rates>Multi Currency application function is active and the Country Mode is set to IL.

 

The Cashiering>Parallel Currency application setting becomes available when Dual Currency = Y.

Available Values.

Y – Yes

N - No (Default)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

The merge code for parallel currency will print contract currency if the contract currency is not local or parallel currency.
