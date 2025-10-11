# Mobile Audio Key Rules

**Topic**: Mobile Audio
**Category**: General
**Source**: Mobile Audio\General\Mobile Audio Key Rules.md
**Generated**: 2025-10-09T10:55:22.233Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Mobile Audio

---

## Documentation Content

# Mobile Audio Key Rules

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mobile_audio_key_rules.htm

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
Mobile Audio Key Rules

Available when the IFC>Mobile Audio Key application parameter is set to Y, select the Configuration>Reservations>Mobile Audio Key Rules menu option to configure the rules that a reservation must meet for the Mobile Audio Key Opt In prompt to be displayed or to permit a reservation from Opting In.
Mobile Audio Key Rules Screen
Opt In Prompt Requirements

Any combination of the following fields can be used to configure the rules that must be met for a reservation to Opt In for the Mobile Audio Key functionality.

Reservation Payment Type. Select the drop down button to select the payment types from the multi-select list of values that must be attached to the reservation to trigger the Mobile Audio Key Opt In prompt or to allow the reservation to Opt In. All payment types are available for selection except for the CP (Chip and Pin) payment type when the IFC>Chip and Pin application parameter is set to Y.

Reservation Type. Select the drop down button to select the reservation type from the multi-select list of values that the reservation must be to trigger the Mobile Audio Key Opt In prompt or to allow the reservation to Opt In. The Checked In reservation type will be excluded from the list of values.

Note: No reservation can Opt In if the Reservation Payment Type and Reservation Type fields do not have any values selected.
Fields Required to Opt In

Mobile Phone Number. The Mobile Phone Number field is a mandatory, read-only, field and is always selected.

Phone Type. Select the mobile phone type from the single select list of values. The default phone type auto populated in this field is MOBILE. Only those communication phone numbers of this type will be recognized as a possible mobile phone number to be used for the Mobile Audio Key functionality.

Email Address. This check box signifies if the guest's email address entry is required or not to participate in the Mobile Audio Key functionality.

See Also

Key Opt in Option
