# OPEN FOLIO Application Setting

**Topic**: Open Folio
**Category**: Application Settings
**Source**: Open Folio\Application Settings\OPEN FOLIO Application Setting.md
**Generated**: 2025-10-09T10:55:22.721Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Open Folio

---

## Documentation Content

# OPEN FOLIO Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/open_folio_param.htm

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
OPEN FOLIO Application Setting

Group.  CASHIERING

Type.  Parameter

Application. PMS

Description. Activate the Open Folio functionality.

Internal Name. OPEN_FOLIO

Property Determination. When the Open Folio Parameter is active, it is possible for the guest to check out and still allow charges to be added to the guest's folio. When the guest checks out and the Check Out with Open Folio option is chosen, the guest may check out with an outstanding balance and charges can continue to be manually posted to the folio until final settlement is made. The property is responsible for monitoring reservations that are checked out with an open folio and for ensuring settlement when appropriate; no limit is placed on the time during which charges may continue to be added to the open folio. Each day during the End of Day routine, checked out reservations for which Check Out with Open Folio is in-effect will not halt processing, even if they have an outstanding balance. The Guest Ledger report will show reservations with an open folio balance.

Activation / Inactivation Rules. 

The CASHIERING > POST STAY CHARGES application function must be active.

This parameter cannot be deactivated when the CASHIERING > AUTO OPEN FOLIO application parameter is active.

Available Values.

Y - Yes

N - No (Default)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

CASHIERING > POST STAY CHARGES application function

CASHIERING > AUTO OPEN FOLIO application parameter

Affected Areas

Menus / Screens / Fields.

Cashiering > Billing

Cashiering > Billing > Shift Tab while cursor in grid

Cashiering > Billing > Advanced

Cashiering > Billing > Early Departure

Cashiering > Quick Check Out

Cashiering > Scheduled Check Out

Reports & Report Forms.

<none>

Permissions.

CHECKOUT WITH OPEN FOLIO

Other Areas.

<none>

Notes.

When manually posting a rate code with a Package on an Open Folio reservation, the entire rate amount is posted to the transaction code on the rate code, the rate amount is not split into room and package amounts. The reason being that the Open Folio reservations are already checked out and do not go through End of Day process as normal in-house reservations. Due to that no allowance and profit/loss postings take place therefore there is no splitting of rate amount.
