# CENTRAL CURRENCY CODE Application Setting

**Topic**: Central Currency
**Category**: Application Settings
**Source**: Central Currency\Application Settings\CENTRAL CURRENCY CODE Application Setting.md
**Generated**: 2025-10-09T10:55:15.955Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Central Currency

---

## Documentation Content

# CENTRAL CURRENCY CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Central_Currency_Code_param.htm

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
CENTRAL CURRENCY CODE Application Setting

Group.  GENERAL

Type.  Settings

Application.

OBI

PMS

Description. Indicates the Central Currency Code of the Central System connected to this Property. If this setting has a value, then OPERA will calculate and store the Exchange Rate with respect to the Property Currency, on OPERA Datamart-Related Statistics Tables in OBI. If this value is empty, then no action is taken by the system and the Property Currency is displayed in OBI - not the Central System's Exchange Rate.

Internal Name. CENTRAL_CURRENCY_CODE

Property Determination. In multi-property environments (OPP MHOT Multi-property add-on license or OPR <version number> ORS license code is active), this setting is specific to the property selected in the Property field from the Application Settings screen.

Activation / Inactivation Rules. 

Null - Property Currency Rates only

Central Currency Code - Central Currency Code Exchange Rate

Available Values.

All OPERA SID Currency Codes

Add On Licenses/Country Specifics.

This setting is available in PMS only when the OBI license code is active (OPB_<version number> or OPI_BUIP <version number>).

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

OBI Dashboards and Reports

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
