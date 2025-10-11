# DIRECT BILL AUTHORIZATIONS AND SETTLEMENT Application Setting

**Topic**: Direct Bill
**Category**: Application Settings
**Source**: Direct Bill\Application Settings\DIRECT BILL AUTHORIZATIONS AND SETTLEMENT Application Setting.md
**Generated**: 2025-10-09T10:55:18.240Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Direct Bill

---

## Documentation Content

# DIRECT BILL AUTHORIZATIONS AND SETTLEMENT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/direct_bill_authorizations_and_settlement_param.htm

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
DIRECT BILL AUTHORIZATIONS AND SETTLEMENT Application Setting

Group.  CASHIERING

Type.  Parameter

Application.

PMS

ORS

Description. Direct Bill Authorizations and Settlement.

Internal Name. DB_AUTH_AND_SETTLEMENT

Property Determination. Activation of this application parameter allows a property to authorize and settle direct bill payments for AR Accounts that have an AR Number attached to the profile. This AR number is then communicated to SAP, who will review the direct bill authorization settlement requests submitted, verify and then either Approve or Decline the request.  This assists in stream lining the credit authorization process for a property.

Activation / Inactivation Rules. 

This application parameter is only displayed when the Enable DB Verification check box is selected on an active CCW Interface Type.

This application parameter can only be activated when the Cashiering>Accounts Receivables application function is set to N.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When this parameter is active, the Cashiering>Authorize Direct Bill application function is updated to N and then hidden from display.

 

Cashiering>AR Settlement Trn Code application setting

Affected Areas

Menus / Screens / Fields.

Multiple Methods of Payment

Room Assignment

Check In Group

OVOS Dashboard (F4)

Reservation Dashboard (CTRL+F4))

Check In

Check Out

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
