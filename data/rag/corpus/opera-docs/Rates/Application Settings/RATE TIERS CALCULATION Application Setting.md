# RATE TIERS CALCULATION Application Setting

**Topic**: Rates
**Category**: Application Settings
**Source**: Rates\Application Settings\RATE TIERS CALCULATION Application Setting.md
**Generated**: 2025-10-09T10:55:25.219Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# RATE TIERS CALCULATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_tiers_calculation_param.htm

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
RATE TIERS CALCULATION Application Setting

Group. RATES

Type. Setting

Application. PMS
                    ORS (Global)

Description. Allow Rate Tier amounts to be based on the Entire Stay of the reservation, First Tier, or on a Daily basis.

Internal Name. RATE_TIERS_CALCULATION 

Property Determination. This allows the flexibility to have rates based on a single rate with discounts based on the entire stay, first tier, or on a daily basis. When set to DAILY, OPERA performs the calculation gradually based on each night within the tier (this applies to dependent rates; not the base rate). When set to FIRST TIER, OPERA uses the rate amount of the first tier, regardless of the length of stay (this applies to dependent rates; not the base rate). When set to ENTIRE STAY, OPERA uses the set fixed rate for the entire stay.

Activation / Inactivation Rules. 

RATES > BASE RATES application function must be active to see this setting.

RATES > RATE TIERS application function must be active to see this setting.

Available Values.

DAILY

FIRST TIER

ENTIRE STAY

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

RATES > BASE RATES application function

RATES > RATE TIERS application function

Affected Areas

Menus / Screens / Fields.

Configuration > Rate Management > Rate Classifications > Rate Codes > Edit > More Tab

Reports & Report Forms.

<none>

Permissions.

RATEMGMT CONFIG > RATE TIERS

Other Areas.

<none>
