# REMOTE CHECKOUT FOLIO DELIVERY Application Setting

**Topic**: Remote Checkout
**Category**: Application Settings
**Source**: Remote Checkout\Application Settings\REMOTE CHECKOUT FOLIO DELIVERY Application Setting.md
**Generated**: 2025-10-09T10:55:25.549Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Remote Checkout

---

## Documentation Content

# REMOTE CHECKOUT FOLIO DELIVERY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/remote_checkout_folio_delivery_param.htm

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
REMOTE CHECKOUT FOLIO DELIVERY Application Setting

Group.  IFC

Type.  Setting

Application.

PMS

Description. Ability to set the Remote Check Out Folio Delivery Method to Print, E-mail or both.

Internal Name. REMOTE_CHECKOUT_FOLIO_DELIVERY

Property Determination. When a guest checks out of the hotel remotely, the value that is selected for this application setting is how the guest will receive their folio for their reservation.

Note: For the guest to receive emails, they first have to agree to receive email communications from the property.

Activation / Inactivation Rules. 

<none>

Available Values.

EMAIL

PRINT

BOTH

Note: When the Reservations>Folio Email Per Window application parameter is set to Y, only the PRINT value is available for selection.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When the check out is completed through a Kiosk or MyStayManager, then the in_email_folio_YN will be set to true (Y) from Webservice.

 

Email Subject and Body will be based on the configuration set for the Billing delivery method from Configuration>Property>Delivery Method>Billing

 

When multiple Folio Windows exist for the reservation, then an email will be sent for each Folio Window. For example, if there are 3 Folio Windows attached to the reservation, then the guest would receive 3 emails.
