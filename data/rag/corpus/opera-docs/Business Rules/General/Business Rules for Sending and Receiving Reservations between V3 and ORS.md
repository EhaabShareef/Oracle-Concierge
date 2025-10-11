# Business Rules for Sending and Receiving Reservations between V3 and ORS

**Topic**: Business Rules
**Category**: General
**Source**: Business Rules\General\Business Rules for Sending and Receiving Reservations between V3 and ORS.md
**Generated**: 2025-10-09T10:55:15.522Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Rules

---

## Documentation Content

# Business Rules for Sending and Receiving Reservations between V3 and ORS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_rules_for_sending_and_receiving_reservations_between_v3_and_ors.htm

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
Business Rules for Sending and Receiving Reservations between V3 and ORS

In ORS a reservation always takes from availability when confirmed (except for waitlist)

All reservations are uploaded and downloaded.

Multi leg reservations are downloaded, if the following applies:

If the second arrival date equals the first leg departure date, one reservation is downloaded with an action trace to change the rate or rate code (room type and number of guests must the same for both legs).
If there are different room types on each leg, a reservation for each room type will be downloaded with a reservation trace attached that will inform the PMS of the second leg.
If the second arrival does not equal the first departure date the Interface creates two reservations in the PMS.
Reservations created in ORS can be modified and canceled at PMS.

Reservations cannot be deleted at the PMS or in ORS.

Waitlist reservations will be downloaded to waitlist tables in the PMS, when waitlisted reservations in the CRS are changed to BOOKED, the Interface will update accordingly in the PMS. If the reservation is ‘moved’ to confirmed at the PMS, the reservation at the ORS is updated.

The ORS supports (day use), therefore, day use reservations will be accepted from PMS.

Once checked-in a reservation can no longer be changed at ORS. However, changes made from the PMS are uploaded.

Share reservations with multiple rooms will not be supported.

Shares created at property level:

can be fully changed in the ORS.
can be canceled in ORS
All other (PMS share) functionality will be supported at the PMS and uploaded for informational purposes only, such as:

split rate functionality
full rate for each sharer.
The Interface uploads a reservation with the earliest arrival and latest departure date, if different arrival/departure dates exist for each sharer.

Any Shares created in ORS and modified at the property can again be changed in ORS.

Any Shares created in PMS can be modified in ORS, but they must have the same date and rate.

The break and combine function is available in ORS.

Shares can only have one rate attached to the one rate code for all sharers. If downloaded the first reservation will receive the full rate.

If a reservation is downloaded with no payment type, the Interface defaults to Cash.

Reservations created at the PMS can be modified and canceled at the ORS

Walk-ins are uploaded in the same manner as other reservations.

Central Comments will be sent between V6 and ORS.

When V3 encounters a locked record in V6 while processing an XML message retrieved from OXI_HUB, it rejects the message and sends a requeue request to OXI_HUB.

We have enhanced the functionality in OXI_HUB to resend the messages when properties send a RESULT messages with REQUEUE request.
There will be a maximum of 5 messages accepted with a 3 minute interval delay for each requeue of the message until the V6 Fidelio PMS unlocks the reservation they are working on.
See Also

Restrictions Supported by the V3 from ORS
Explanation_of_Business_Rules_for_Oversell
Business_Rules_for_Sending_and_Receiving_Profiles_between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Rates
Business_Rules_for_Sending_and_Receiving_Package_Elements_Between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Blocks_between_V3_and_ORS
