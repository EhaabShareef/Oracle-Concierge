# Catering Package Template Configuration (BI) (REP CAT PACKAGE CONFIG BI.REP with REP CAT PACKAGE CONFIG BI.FMX)

**Topic**: Catering
**Category**: Configuration
**Source**: Catering\Configuration\Catering Package_Template Configuration (BI) (REP_CAT_PACKAGE_CONFIG_BI.REP with REP_CAT_PACKAGE_CONFIG_BI.FMX).md
**Generated**: 2025-10-09T10:55:15.825Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Catering

---

## Documentation Content

# Catering Package/Template Configuration (BI) (REP_CAT_PACKAGE_CONFIG_BI.REP with REP_CAT_PACKAGE_CONFIG_BI.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/31631.htm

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
Catering Package/Template Configuration (BI) (REP_CAT_PACKAGE_CONFIG_BI.REP with REP_CAT_PACKAGE_CONFIG_BI.FMX)

The Catering Package / Template Configuration (BI) report displays detailed configuration information for Catering Packages or Templates in a BI Publisher report. The report can be filtered by Booking Dates; Sell Dates; Package or Template codes; Web packages only; Menu items, Setup details; and displays Packages only, Templates only, or Both.

Note: For more information on configuring Catering Packages and Templates, see Catering Package and Template Setup.
Prerequisites

This report can only be configured in a property with an active OPERA Sales and Catering or SFA license.
This report is only visible when one of the following application functions is active:
Catering>Event Packages
Catering>Event Templates
This report is a BI Publisher report. We do not recommend customizing it.
Report Name = Catering Package / Template Configuration (BI)
File Name = rep_cat_package_config_bi.rtf
Form to run = rep_cat_package_config_bi.fmx
Data Template = rep_cat_package_config_bi.odtSelection Criteria

Property. Available when OPS_MHT2 license is active. Choose the property for which the report should be printed.

Booking Dates

From/To. Filter for Catering Packages that are allowed to be attached to business blocks with stay dates during this date range.

Sell Dates

From/To. Filter for Catering Packages that are allowed to be attached to business blocks with stay dates during this date range.

Catering Package

Package/Template. Select from the LOV package and/or template codes you would like in the report.

Print Web Packages Only. Select this check box to include only web bookable packages in the report. When unselected, all packages will be considered.

Print Menu Items. Select this check box to include menu items in the report.

Print Setup Details. Select this check box to include the function space and setup information in the report.

Type (Mandatory) Select one of the three option buttons to determine what will be included in the report:

Packages. Only Catering Packages will be included.
Templates. Only Catering Templates will be included.
Both. Both Catering Packages and Catering Templates will be included.Report Data

The report can display by Package Type only, Template Type only, or both. Following are examples of Package Type only and Template Type only.
Package Type

Template Type
