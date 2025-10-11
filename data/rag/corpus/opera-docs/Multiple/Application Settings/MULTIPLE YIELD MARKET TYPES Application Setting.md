# MULTIPLE YIELD MARKET TYPES Application Setting

**Topic**: Multiple
**Category**: Application Settings
**Source**: Multiple\Application Settings\MULTIPLE YIELD MARKET TYPES Application Setting.md
**Generated**: 2025-10-09T10:55:22.343Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Multiple

---

## Documentation Content

# MULTIPLE YIELD MARKET TYPES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/multiple_yield_market_types_param.htm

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
MULTIPLE YIELD MARKET TYPES Application Setting

Group.  Rates

Type.  Parameter

Application. PMS
                ORS (Property Level)

Description.  Activate Multiple Yield Market Types Functionality

Internal Name. MULTIPLE_YIELD_MARKET_TYPES

Property Determination.  Activate Multiple Yield Market Types to allow users to define a default yield market type and multiple yield market types on a rate header. When this parameter is active a Yield Market search field will be available on the Rate Query screen.  When this parameter is inactive a single yield market type can be associated with a rate code and no Yield Market search field is available on the Rate Query screen. With either setting, the rate code is compared to the corresponding yield market type rate hurdle in determining availability.

Activation / Inactivation Rules. 

Rates>Multiple Yield Market Types parameter is available when Rates> Yield Market Types is active.

Available Values.

Y- Yes

N- No (default)

Add On Licenses/Country Specifics.

OPX_RAIN2 must be active.

Other Application Settings.

 

Affected Areas

Menus / Screens / Fields.

F5>Rate Query>Yield Market search field

Configuration>Rate Management>Rate Classifications>Rate Codes

Configuration>Rate Management>Yield>Yield Markets

Configuration>Rate Management>Yield>Hurdle Rates

Reservation screen More Fields tab: Yield Market field may be screen painted (OPX_RAIN2).

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
