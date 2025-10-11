# Video Check Out

**Topic**: Video Check
**Category**: General
**Source**: Video Check\General\Video Check Out.md
**Generated**: 2025-10-09T10:55:28.794Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Video Check

---

## Documentation Content

# Video Check Out

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/video_checkout.htm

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
Video Check Out

Note: To use this feature, the property must have a Video Systems Interface (e.g., On Command Video, Pacific Pay Video, CableCom) license, that supports the video check out functionality.

Guests can view their folio and check out from their room via the in-room television. When the IFC > Video Checkout application parameter is set to Y, the Video Checkout check box is available on the reservation Privileges screen. (You can access the Privileges screen by selecting the Privileges button from the Reservation screen Options menu, or the Billing screen Options menu.) Select this option to enable video checkout for the guest. (This option is selected by default for reservations with a credit card payment method that has an IFC CC Type specified.)

Note: If the Payment Method is not IFC CC TYPE, the default value can be set for the Video Checkout check box using the Configuration > Setup > Screen Design > Field and Button Defaults functionality for the Reservation Screen Name.

When the Reservations > Payment Types Per Window application function is active, the multi payment methods is available for video checkout. The video check-out routine that posts the payment to the different windows has to check the payment type for the window and post on the transaction code linked to the payment method but only if the payment method is allowed for video checkout. This feature is particularly useful when guests want to divide portions of their stay between two or more credit cards. If payment types are not defined on the other windows, then the main payment type on the reservation will be used.

A guest can use the video check out only when:

The reservation payment type is a credit card, direct bill or comp payment and the departure date is equal to the business date. Video checkout is not available for early departures (that is, if the guest wants to check out prior to the departure date).
A Cash payment type is allowed for video checkout if the folio balance is zero.
If these conditions are not met, the guest will receive a message on the video monitor telling them that they need to go to the front desk to check out.

Note: With a Direct Bill payment type, there must be an AR set up on the guest/company profile or on the folio window. With a Comp payment type, there must be an AR set up on the authorizer, or the Application Setting for 'Default Comp Method of Payment' must have a value.

See Also

Check Out
Privileges
Multiple Methods of Payment Per Reservation
