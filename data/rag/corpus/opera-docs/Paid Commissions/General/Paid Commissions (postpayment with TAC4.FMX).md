# Paid Commissions (postpayment with TAC4.FMX)

**Topic**: Paid Commissions
**Category**: General
**Source**: Paid Commissions\General\Paid Commissions (postpayment with TAC4.FMX).md
**Generated**: 2025-10-09T10:55:23.757Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Paid Commissions

---

## Documentation Content

# Paid Commissions (postpayment with TAC4.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/postpayment_help.htm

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
Paid Commissions (postpayment with TAC4.FMX)

This report is available when the OPP_COM Commission Handling add-on license is active.

This report can be run from within Commission Processing or by selecting the Miscellaneous>Reports menu bar option.   When accessed from Commissions Processing (by selecting the Reports button on the Commissions Processing screen), the selected Bank Account and Travel Agent/Source are pre-populated into the selection criteria FMX.

The Paid Commission report will provide the same information displayed in the Commission Register screen.   This includes all Reservations and corresponding Travel Agents/Source Profiles that have been processed.  The filter criteria on the COM4.FMX allow the report output to be fine tuned to only display very specific records.
Selection Criteria
Commission Paid Date

Commission Paid Date. From and To Date of when the Commission Payment was processed.  These fields can be left blank and the report will return data based on the other selection criteria.  For example, if property wants to see all Commissions that have been paid to a specific Bank Account, select only the Bank Account and the report output will include all Travel Agents/Source within that Bank Account that have been paid.
Filter

Bank Account.  Multi Select LOV of all configured Bank Accounts.

Travel Agent/Source.  Multi Select LOV of all Travel Agent or Source Profiles that have a record in the Commissions Register screen.  If a specific Bank Account is selected, the LOV for Travel Agent/Source will only return those Travel Agent/Source Profiles that are in that Bank Account. Source is available when the Profiles>Source application function is set to Y.

City.  Multi Select LOV of all configured Cities.  The LOV will work in conjunction with the Bank Account and Travel Agent/Source fields.  Meaning, the Cities displayed will validate on the Travel Agent Source Profiles that have been selected or are attached to the Bank Account selected.

IATA Number.  Enter an IATA number configured on a Travel Agent/Source Profile.  The value must be an exact match.

Include Notes. Select the check box to include the notes pertaining to the post payment in the output of the report.
Report Output

Note: The Total Checks field at the end of the report appears only if all selected bank accounts and/or travel agents work in the same currency.
