# TRANSFER OWNER Application Setting

**Topic**: Transfer
**Category**: Application Settings
**Source**: Transfer\Application Settings\TRANSFER OWNER Application Setting.md
**Generated**: 2025-10-09T10:55:28.181Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Transfer

---

## Documentation Content

# TRANSFER OWNER Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/transfer_owner_param.htm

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
TRANSFER OWNER Application Setting

Group.  OWNERSHIP

Type. Function

Application. OVOS

Description.  Transfer reservation charges to the Owner Account.

Property Determination. Activation of this parameter allows a property to transfer selected Owner and Authorized User charges to the Owner account in OVOS. Items are transferred with a payment type of direct bill (DB), and the owner can check out without going through the Front Office process and without setting up a separate owner account in AR.

Activation / Inactivation Rules. 

Available when the OPV_<version number> Opera Vacation Ownership license is active.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Ownership>Accounts>Owner Accounts>Select>Options>Transfer

Cashiering>Billing>Select>Right Click>Transfer to Owner option

Reports & Report Forms.

<none>

Permissions.

OVOS Accounts>Transfer Owner Account

Notes.

When the OPV_<version number> OPERA Vacation Ownership System license is active and the Reservations>Mandatory AR Account for Direct Bill Payment Type application is set to Reservation, Check In, or Reservation/Check In, then for a Owner/Auth. User reservation, a valid AR account must exist if Direct Bill payment method is being associated with a reservation.
 

If Transfer Owner parameter is active and transactions are transferred to Owner and then folio is settled to direct bill, then it will be sent to the Owner account.

If Transfer Owner parameter is active and transactions are NOT transferred to Owner and then folio is settled to direct bill, then it will be sent to the an AR account. If there is no AR account, OPERA will prompt to create an AR account. Transactions will not be sent to a Owner account.

If Transfer Owner parameter is NOT active and transactions are settled to direct bill, then it will be sent to the an AR account. If there is no AR account, OPERA will prompt to create an AR account. Transactions will not be sent to a Owner account.
