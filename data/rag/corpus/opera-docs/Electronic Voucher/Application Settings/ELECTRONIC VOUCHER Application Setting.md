# ELECTRONIC VOUCHER Application Setting

**Topic**: Electronic Voucher
**Category**: Application Settings
**Source**: Electronic Voucher\Application Settings\ELECTRONIC VOUCHER Application Setting.md
**Generated**: 2025-10-09T10:55:18.665Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Electronic Voucher

---

## Documentation Content

# ELECTRONIC VOUCHER Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/electronic_voucher_param.htm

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
ELECTRONIC VOUCHER Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application.

PMS

Description. Electronic vouchers can be generated and associated with a reservation. These vouchers can only be applied based on specific transaction codes automatically by OPERA when transaction is posted to a folio.

Internal Name. ELECTRONIC_VOUCHER

Property Determination. Activation of this application parameter allows a property to eliminate their current paper voucher functionality and use electronic vouchers that will automatically be generated and attached to the guest reservations based on the configured membership type and levels. This enables properties to streamline the voucher handling process.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application parameter is only available when the Reservations>Vouchers application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Configuration>Setup>Electronic Vouchers

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

The Electronic Voucher application parameter cannot be set to N if there are any In House reservations that have an un-expired Electronic Voucher attached to it.
