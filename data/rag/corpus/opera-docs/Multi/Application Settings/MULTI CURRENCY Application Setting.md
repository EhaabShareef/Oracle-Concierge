# MULTI CURRENCY Application Setting

**Topic**: Multi
**Category**: Application Settings
**Source**: Multi\Application Settings\MULTI CURRENCY Application Setting.md
**Generated**: 2025-10-09T10:55:22.299Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Multi

---

## Documentation Content

# MULTI CURRENCY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/multi_currency_param.htm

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
MULTI CURRENCY Application Setting

Group.  RATES

Type.  Parameter

Application.  PMS

                     S&C

                     ORS (Global)

Description.  Ability to Quote and Post Rates in both Local and Foreign Currencies

Internal Name. MULTI_CURRENCY

Property Determination. Do you currently require the ability to quote and configure rates in multiple currencies? When this functionality is active, both allowance packages and non-allowance packages set up in one currency may be attached to rate codes, reservations, and blocks configured in another currency.

Activation / Inactivation Rules. 

This parameter cannot be inactivated if such cross- currency associations between packages and reservations, rate codes, or business blocks exists.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Only displayed when the Cashiering>Foreign Currency Handling application function is set to Y.

 

If prior to printing the guest folio the user has not changed the Summary Currency setting on the Folio Style screen, OPERA prints reference currency information on the folio using the payer’s reference currency. The payer’s reference currency is set using the Reference currency field on the Profile screen. If no reference currency is available for the payer, the reference currency is taken from the Reference Currency Code application setting.

Affected Areas

Menus / Screens / Fields.

F5>Rate Query

 

Configuration>Rate Management>Rate Classifications> Rate Codes

 

Configuration>Rate Management>Packages>Package Codes

 

Cashiering> Billing

 

Cashiering> Cashier Closure

 

Reservations> Options>Package Options

Reports & Report Forms.

history_forecast

Permissions.

<none>

Other Areas.

sample_grp_folio
