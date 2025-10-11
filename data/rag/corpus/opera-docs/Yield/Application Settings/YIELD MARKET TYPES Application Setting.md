# YIELD MARKET TYPES Application Setting

**Topic**: Yield
**Category**: Application Settings
**Source**: Yield\Application Settings\YIELD MARKET TYPES Application Setting.md
**Generated**: 2025-10-09T10:55:29.112Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Yield

---

## Documentation Content

# YIELD MARKET TYPES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/yield_market_types_param.htm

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
YIELD MARKET TYPES Application Setting

Group.  RATES

Type.  Parameter

Application. PMS

                 ORS

                    ORMS

Description.  Activate Yield Market Type Hurdle Functionality

Internal Name. YIELD_MARKET_TYPES

Property Determination.  Yield Market Types can be used to implement a system of multiple hurdles for a specified date. When a hurdle rate is sent to OPERA, the yield market types feature allows a different yield market type to be associated with each hurdle rate set for the given date (i.e., Entitlement vs Non- Entitlement or Negotiated Rates) Yield Market Types are then associated to each Rate Code, which assists in the filtering of availability via the Rate Query screen.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

OPX_RAIN2 or ORMS (OPP_OPUS, OPO_500, OPK_500, or OPH_500) must be active.

Other Application Settings.

Rates>Multiple Yield Market Types parameter is available when Rates> Yield Market Types is active.

Affected Areas

Menus / Screens / Fields.

F5>Rate Query>Yield Market search field

Configuration>Rate Management>Rate Classifications>Rate Codes

Configuration>Rate Management>Yield>Yield Markets

Configuration>Rate Management>Yield>Hurdle Rates

Reservation screen More Fields tab: Yield Market field can be screen painted (OPX_RAIN2).

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
