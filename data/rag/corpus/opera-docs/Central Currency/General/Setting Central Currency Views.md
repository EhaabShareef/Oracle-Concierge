# Setting Central Currency Views

**Topic**: Central Currency
**Category**: General
**Source**: Central Currency\General\Setting Central Currency Views.md
**Generated**: 2025-10-09T10:55:15.957Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Central Currency

---

## Documentation Content

# Setting Central Currency Views

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Setting_Central_Currency_Views.htm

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
Setting Central Currency Views

Central Currency Amounts can be set for viewing in all data marts, including all BI reports, based on exchange rates per property. Central Currency is identified on columns starting with  "c_" and can be viewed along with the local currency amount columns.
Example: DM_STAY_VW
The local currency amount columns are identified as:
TOTAL_REVENUE_NET
ROOM_REVENUE_NET
F_B_REVENUE_NET
OTHER_REVENUE_NET
NON_REVENUE_NET
TOTAL_REVENUE_GROSS
ROOM_REVENUE_GROSS
F_B_REVENUE_GROSS
OTHER_REVENUE_GROSS
NON_REVENUE_GROSS
The central currency amount columns are identified as:
C_EXCHANGE_RATE
C_TOTAL_REVENUE_NET
C_ROOM_REVENUE_NET
C_F_B_REVENUE_NET
C_OTHER_REVENUE_NET
C_NON_REVENUE_NET
C_TOTAL_REVENUE_GROSS
C_ROOM_REVENUE_GROSS
C_F_B_REVENUE_GROSS
C_OTHER_REVENUE_GROSS
C_NON_REVENUE_GROSS
Prerequisites

Verify that the add-on license code OPI_BIDA or OPI_BIEX is active in OCIS, or that the OBI OPI_<version number> OBI Enterprise (Multiple Properties) or OPI_BUIP_<version number> OBI Standard (Single) license codes are active.
Configure Central Currency for Datamart Views

Access Property Configuration>CRO Configuration and verify that the CRO's local central currency code is selected.
Set the exchange rate type in Application Settings>Global>Profiles>DEFAULT STAY RECORD EXCHANGE CODE. This application setting sets a default exchange code for stay records upload. Since more than one exchange code (set up via Configuration>Cashiering>Foreign Currency>Exchange Codes) can be defined for the memberships area (the Membership check box is selected on the Exchange Codes - New/Edit screen), this setting defines which of these codes will be used to calculate the exchange rate for stay records.
Verify that the exchange rate and exchange percentage for the currency type is configured in Configuration>Cashiering>Foreign Currency>Exchange Rates. This menu option is available when the Cashiering>Foreign Currency Handling application function is set to Y.
These steps will provide the correct values for central rate exchange calculations and views in OBI and data marts.
In OBI, do a full rebuild of the cubes and the currency exchange will apply to the selected OBI cubes.
