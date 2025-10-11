# CHIP AND PIN Application Setting

**Topic**: Chip Pin
**Category**: Application Settings
**Source**: Chip Pin\Application Settings\CHIP AND PIN Application Setting.md
**Generated**: 2025-10-09T10:55:16.254Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Chip Pin

---

## Documentation Content

# CHIP AND PIN Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/chip_and_pin_param.htm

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
CHIP AND PIN Application Setting

Group.  IFC

Type.  Parameter

Application. PMS

                    OEDS (Kiosk)

Description.  Activate Chip and Pin Functionality

Property Determination. With Chip and PIN, the credit card or membership card incorporates a microchip that stores information that can be used to verify the validity of the card and authenticate the customer based on a PIN. When the card is inserted into a specially designed reader, the customer is prompted to enter their PIN number for authentication using a PIN keypad.  Authentication and verification may take place online or offline, depending on the characteristics of the transaction. The added level of security provided by the microchip and PIN combination is intended to cut down on fraudulent use and card counterfeiting. Use of Chip and PIN functionality requires that the appropriate reader hardware be available at the OPERA workstation; in addition, in OPERA system configuration, the Workstations screen Chip and PIN check box must be selected. (The reader hardware is attached to the EFT device rather than directly to the workstation as with the standard credit card swipe reader.)

Activation / Inactivation Rules. 

An active credit card interface of the EFT or CCW interface type is required for this parameter to be visible.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations > Edit > Payment LOV option CP

Configuration > Setup > Workstations

Configuration > Setup > Property Interfaces > Credit Card Interface > Functionality Setup

Configuration > Profile > Memberships > Types

Reservation > Profile > Options > Membership > New or Edit

Reservation > Profile > Member Lamp > New or Edit

Reports & Report Forms.

New merge codes on Folios and Payment Receipts

Permissions.

<none>

Other Areas.

<none>
