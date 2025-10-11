# Guest Trial Balance (gl trial balance with CAS4.FMX)

**Topic**: Guests
**Category**: General
**Source**: Guests\General\Guest Trial Balance (gl_trial_balance with CAS4.FMX).md
**Generated**: 2025-10-09T10:55:20.258Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Guests

---

## Documentation Content

# Guest Trial Balance (gl_trial_balance with CAS4.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gl_trial_balance_help_1.htm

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
Guest Trial Balance (gl_trial_balance with CAS4.FMX)

The Guest Trial Balance Report displays all guests in house and their folio balances. Users can also elect to include reservations which have checked out on the current business date.
Selection Criteria
Filter

Room Class. A list of all Room Classes configured for your property. The filter is only displayed when the GENERAL > ROOM CLASS application function is set to Y.

Room Type. A list of all Room Types configured for your property.
Include

Routing Instructions. Select to display routing instructions that are attached to the guests account. For routing instructions that are not for the entire stay, the dates that apply to the routing instruction show on the report (Routed to Room 2001 (04/22/05-04/23/05) ROOM. 1008). The check box appears when the CASHIERING > ROUTING application function is set to Y.

Note: The Delimited file output format will not correctly generate when the Routing Instructions check box is selected.

Checked Out. Select to display guests who have checked out. This includes checked out reservations that have an open folio status.
Report Output

When the application function CASHIERING > PRE STAY CHARGES is active, the report also shows future reservations with balances.

Room. Room number of the reservation.

Name. Name of the guest.

Arr. Date. Arrival date of the reservation.

Dep. Date. Departure date of the reservation.

Opening Balance. Total balance of the guest account for the date in which the report was ran.

Debits. Total Amount that has been charged to the guests account.

Transfer Debit. Any amounts charged to the guest account as a result of a transfer.

Credits. Total Amount that has been paid against the account by the guest.

Transfer Credit. Any amounts that have been transferred to the guests account and that is considered a credit.

Closing Balance. Closing balance for the account. This column is calculated by the following formula: Opening Balance + Debits + Transfer Debit - Credits - Transfer Credits.

Folio No. If the account has been settled, the folio number for the settlement is displayed.

Status. Reservation status.
