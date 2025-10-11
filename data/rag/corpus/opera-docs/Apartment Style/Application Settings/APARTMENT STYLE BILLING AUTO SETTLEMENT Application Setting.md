# APARTMENT STYLE BILLING AUTO SETTLEMENT Application Setting

**Topic**: Apartment Style
**Category**: Application Settings
**Source**: Apartment Style\Application Settings\APARTMENT STYLE BILLING AUTO SETTLEMENT Application Setting.md
**Generated**: 2025-10-09T10:55:14.207Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Apartment Style

---

## Documentation Content

# APARTMENT STYLE BILLING AUTO SETTLEMENT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/apartment_style_billing_auto_settlement_param.htm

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
APARTMENT STYLE BILLING AUTO SETTLEMENT Application Setting

Group.  CASHIERING

Type.  Parameter

Application.

PMS

Description. Settle the window to which Apartment Style Billing cycle charges are posted during the End of Day or upon Check In to Direct Bill.

Internal Name. ASB_AUTO_SETTLEMENT

Property Determination. Activation of this application parameter will automatically settle all of the ASB postings attached to the reservation, and any other posting included in the Billing Window where the ASB posting are located, right after they are posted during the End of Day routine or right when the guest checks in for their reservation. But for this sequence to occur, the following conditions must be met:

A valid AR Account must exist for the profile that is attached to the Billing Window where the ASB posting are located.
A Direct Bill payment type must be attached to the Billing Window.
The Cashiering > Authorize Direct Bill application function must be set to Y and the reservation itself must be authorized for Direct Bill.
A Printer Task for folio printing is configured. If a printer task is not configured, then a message will be displayed to notify the user and the check in cannot be completed.
If these conditions are not met, then the guest's reservation cannot be checked in.

Activation / Inactivation Rules. 

Activation of this application parameter will automatically set the Cashiering > Auto Folio Settlement application function to Y.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

The Rates > Apartment Style Billing application function must be set to Y for this parameter to be available.

Affected Areas

Menus / Screens / Fields.

End of Day > Night Audit

Reservation Check In

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
