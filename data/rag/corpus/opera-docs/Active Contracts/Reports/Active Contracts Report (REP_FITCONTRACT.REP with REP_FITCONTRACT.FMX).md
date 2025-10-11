# Active Contracts Report (REP FITCONTRACT.REP with REP FITCONTRACT.FMX)

**Topic**: Active Contracts
**Category**: Reports
**Source**: Active Contracts\Reports\Active Contracts Report (REP_FITCONTRACT.REP with REP_FITCONTRACT.FMX).md
**Generated**: 2025-10-09T10:55:13.660Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Active Contracts

---

## Documentation Content

# Active Contracts Report (REP_FITCONTRACT.REP with REP_FITCONTRACT.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_fitcontract_help.htm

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
Active Contracts Report (REP_FITCONTRACT.REP with REP_FITCONTRACT.FMX)

The Active Contracts Report is a listing of all active FIT contracts as selected on the report form. This report can be created with specific FIT Contracts, or can be filtered by contract type, owner, status, discount level, or date range. This report is only available in S&C or SFA when the application function FIT Contracts is set to Y.

When this report is run for an SFA Resort, the report data pulls from the Main Contract and:

 The Project Room Nights and Revenue will be a summary of all the Hotels.
 The Notes will pull from the Main Contract.
3. When run for a specific Resort, the report data will pull from that Hotel’s tab and:

  The projected Room Nights and Revenue will be based on the selected Hotel.
  The Notes will pull from the selected Hotel.Selection Criteria

Property. Available when either the OPP_MHT2 or OPS_MHT2 license is active. Choose the property for which the report should be printed.

Contract Date Range From/To. Use the From/To Contract Date range feature to filter this report for contracts between certain dates.

Status Change Date Range From/To. Use the From/To Status Change Date range feature to filter this report for contracts that have changed to a certain status in a pre-defined date range.

Account IDs. Search for active contracts of specific accounts. When selected, the Account Search screen displays to select the accounts to print this report for. Accounts having a contract associated with them display an indicator lamp stating Contract at the bottom of the account search screen; this greatly helps to speed along the process of only adding accounts with contracts to this report.

Contract Type. Search for active contracts by contract type, i.e. Global Corporate Contract or Local Corporate Contract, etc.

Contract Owner. Select a Contract Owner for which this report should return active contracts.

Contract Status. Select specific contract statuses to filter this report by. For example to return only active contracts with a DEF (Definite) status, you would select DEF from this field's LOV.

FIT Contract IDs. Select this to return specific FIT Contracts for this report. Even though a FIT Contract ID has been selected, that contract might not display if the contract does not meet other search filters used on this report. For instance, if you select three specific contract IDs and also a contract status or a date range that does not match the selected contract, that contract will NOT print on this report.

Discount Level. Filter FIT Contracts by a specified discount level.
Report Data

The data on this report prints by row for each FIT Contract in the listing. The first row contains the Account Name followed by the following contract details: Primary Address, Account Owner, Contract Owner, Primary Phone, Contact, Contract Name, FIT Contract Type, Property, From/To Date Range, Projected Room Nights, Projected F&B Revenue, Projected Room Revenue, Projected Other Revenue, Projected total Revenue, Global Discount and any Notes that may have been added to the FIT Contract. This report can be printed as a listing of specific FIT Contracts, using the FIT Contract IDs filter, or can be ordered by contract type, contract owner, contract status, discount level, or a date range.

Note: This report has been formatted to open in data delimited format (e.g., via Excel) containing all columns and no surplus formatting labels.
