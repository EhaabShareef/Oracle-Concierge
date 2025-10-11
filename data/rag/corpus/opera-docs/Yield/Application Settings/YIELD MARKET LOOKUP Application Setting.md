# YIELD MARKET LOOKUP Application Setting

**Topic**: Yield
**Category**: Application Settings
**Source**: Yield\Application Settings\YIELD MARKET LOOKUP Application Setting.md
**Generated**: 2025-10-09T10:55:29.108Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Yield

---

## Documentation Content

# YIELD MARKET LOOKUP Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/yield_market_lookup_param.htm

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
YIELD MARKET LOOKUP Application Setting

Group.  MEMBERSHIP

Type.  Function

Application.

PMS

ORS

Description. Perform a Lookup to obtain Rates based on Yield Market Type.

Internal Name. YIELD_MARKET_LOOKUP

Property Determination. When this application function is active and a membership number is entered on the Rate Query or Define Search screens with a membership type equal to the Profiles>Default Membership Type application setting, OPERA invokes a web service call to a third party system to obtain the Yield Market Code and associated Guest Value.

Activation / Inactivation Rules. 

The OPX_RAIN2 OPERA 2-Way Exchange for Rainmaker license needs to be active and the correct web service needs to be setup for Rainmaker in the External Database Setup.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Property>Multi-Property Setup>Sell Button

Configuration>Property>Property Details>Options>Sell Screen Setup

ORS>Configuration>Property>CRO Configuration>Edit/New>Sell Button

Miscellaneous>Show Quick Keys>Rate Plan Query (F5)>Rate Query

Rate Query (F5)

Reservations>Cross Selling

Cross Selling (F7)

ORS>Reservations>Sales Screen

Turnaways

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
