# Accounts and Contact Listing (REP ACCCON.REP with REP ACCCON.FMX)

**Topic**: Accounts
**Category**: General
**Source**: Accounts\General\Accounts and Contact Listing (REP_ACCCON.REP with REP_ACCCON.FMX).md
**Generated**: 2025-10-09T10:55:13.372Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts

---

## Documentation Content

# Accounts and Contact Listing (REP_ACCCON.REP with REP_ACCCON.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rep_acccon_help.htm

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
Accounts and Contact Listing (REP_ACCCON.REP with REP_ACCCON.FMX)

This report is used to show all Accounts and their Contacts that meet the selected filter criteria. A good example for when to use this report would be for the preparation of a sales trip, to print out a list of all customers and potential customers in a certain region and/or within a certain industry.

Note: This report requires that the user be granted the ACCOUNT PRINT permission in the selected property to run the report. Also, the Property LOV in this report is further limited by the properties to which the user has the appropriate access granted.
Selection Criteria
Creation Date Range

From/To. Select a To and From date range to specify the range of account creation dates to be covered by the report. The default (null) is all creation dates.
Accounts

Account. Select the down arrow to choose the accounts to report on. The Account Search screen appears. Use the Account Search screen search options to identify the accounts to report on. Mark an X next to the accounts you have chosen.

When you return to the configuration screen, the internal name ID numbers of the selected accounts appear in the Account field.

The default (null) is all accounts.

Account Owner. Select only accounts of the specified PRIMARY owner.

Country/State. Select the Country and/or State to identify for this report.

Product Interest. Select a product interest  to return all accounts with the that have it associated to them  (e.g., banquets, conventions, gaming promotions).

Industry Code. Select an industry code to return all accounts with the that have it associated to them (e.g., airlines, information technology, software development).
Account Postal Codes Range

Configuration Codes. Allows for selection and validation against pre-configured postal codes ranges (in e.g., the USA).

Free Format. Allows to type any postal codes without validation against configuration data – use for countries and regions where no pre-configured postal code ranges exist.

From/To. When the Configuration Codes option is selected, use the From/To Range fields to select from a list, a range of postal codes to search within. For example, to search for zip codes within the entire state of North Carolina, you would select from the list From: 28001 (Albermarle) To: 28909 (Warne). Because foreign countries use typically shorter postal codes than in the US, any country falling within the selected postal code range will also be considered.

When the Free Format option is selected, manually enter a range of zip codes to search within. For example, if you wanted to search only within the city of Charlotte, North Carolina you would manually enter From: 28201 To: 28209.
Contact

Contact Owner. Select only contacts of the specified PRIMARY owner.

Creation User. Select a creation user (user who created the contact) if the creation user and primary owner of the contact differ.

Print Active Only. Print only active accounts and contacts.
Report Data

The report will print in list format in alpha order by account name. Apart from the account and contact names, the address details as well as telephone and other communication details will print on the report. The account type and the account owner are also printed beside the account name.
