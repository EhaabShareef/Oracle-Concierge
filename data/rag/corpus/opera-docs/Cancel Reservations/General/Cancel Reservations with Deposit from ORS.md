# Cancel Reservations with Deposit from ORS

**Topic**: Cancel Reservations
**Category**: General
**Source**: Cancel Reservations\General\Cancel Reservations with Deposit from ORS.md
**Generated**: 2025-10-09T10:55:15.662Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cancel Reservations

---

## Documentation Content

# Cancel Reservations with Deposit from ORS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cancel_reservations_with_deposit_from_ors_1.htm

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
Cancel Reservations with Deposit from ORS

Reservations guaranteed by deposit in the PMS can now be viewed in the ORS system. When a reservation is booked in the PMS the information of the deposit is placed in a UDFN25 field of the database. The information in ORS will be under Deposit Received with the amount that was actually charged at the property level.

To control how the deposits are released at the property level, there is a parameter in OXI_RESERVATIONS group called DEPOSIT_RECEIVED_CANCEL_DELIVERY.

The settings are NORMAL and OFFLINE. Now that ORS can see the deposit in PMS, when a reservation is canceled, choosing a setting will affect all hotels that are linked to OXI-OPERA, OXI-V6 or OXI-V7 on a global scale.

NORMAL – when a reservation is canceled the cancel message is sent to the property via the primary delivery method. If the property is getting messages via the HTTP delivery as a primary then the cancel message will go and the reservation is subject to the cancellation rules.

OFFLINE – when a reservation is canceled the message will not go to the property via the primary delivery method. It will be delivered according to the property Fail-over setups. If the property has anyone of FAX, EMAIL or PRINT setup as a secondary method of delivery the cancel will be sent this way. This will allow the hotel to decide how the deposit should be handled when a cancellation is done.
