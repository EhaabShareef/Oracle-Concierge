# REFERENCE CURRENCY CALCULATION Application Setting

**Topic**: Reference Currency
**Category**: Application Settings
**Source**: Reference Currency\Application Settings\REFERENCE CURRENCY CALCULATION Application Setting.md
**Generated**: 2025-10-09T10:55:25.434Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reference Currency

---

## Documentation Content

# REFERENCE CURRENCY CALCULATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reference_currency_calculation_param.htm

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
REFERENCE CURRENCY CALCULATION Application Setting

Group. CASHIERING

Type. Setting

Application. PMS

Description. Determine how the Reference Currency displays on the folio. If CURRENT, then the Reference Currency amounts are based on the exchange rate calculation for the date the folio is printed/previewed. If ACTUAL, then the Reference Currency amounts are based on the exchange rate calculation for the date the transaction was posted.

Internal Name. REFERENCE_CURRENCY_CALCULATION

Property Determination. The Delete button is not available on the Past Exchange Rates screen to prevent loss of any previously configured exchange rates. Folios display values based on the Exchange Rate calculation for the current business date when set to CURRENT. Folios display values based on the Exchange Rate calculation for the posting date when set to ACTUAL.

Activation / Inactivation Rules. 

The RATES > MULTI CURRENCY application parameter must be set to Y.

Available Values.

CURRENT (default)

ACTUAL

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

RATES > MULTI CURRENCY application parameter

Affected Areas

Menus / Screens / Fields.

Configuration > Cashiering > Foreign Currency > Exchange Rates

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.
