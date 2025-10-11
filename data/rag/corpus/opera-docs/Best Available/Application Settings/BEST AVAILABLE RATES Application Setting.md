# BEST AVAILABLE RATES Application Setting

**Topic**: Best Available
**Category**: Application Settings
**Source**: Best Available\Application Settings\BEST AVAILABLE RATES Application Setting.md
**Generated**: 2025-10-09T10:55:15.039Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Best Available

---

## Documentation Content

# BEST AVAILABLE RATES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/best_available_rates_param.htm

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
BEST AVAILABLE RATES Application Setting

Group.  RATES

Type.  Function

Application.  PMS
                     ORS (Global)

Description.  Display the best available rate per room type in the rate query display.

Property Determination. The feature displays best available rates by room type for a specific date range. Each property can determine the (up to 25) rate codes when calculating the best available rate (BAR) for a reservation. To find the BAR, OPERA will search through the 25 chosen rate codes and determine the 4 best available rates for each room type. The best available rate is determined by the lowest amount that will be charged the guest. The determination is made strictly on rate amount. This means the first choice for room type KB might be $100.00 and the second choice for KB might be $105.00, but the $105.00 includes breakfast.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Rate Management>Rate Classifications>Best Available Rate Selection

 

Configuration>Rate Management>Rate Classifications>Rate Codes>Edit>BAR check box

 

F5>Rate Query

 

F7>Sales Screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
