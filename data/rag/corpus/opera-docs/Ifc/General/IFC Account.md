# IFC Account

**Topic**: Ifc
**Category**: General
**Source**: Ifc\General\IFC Account.md
**Generated**: 2025-10-09T10:55:20.559Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc

---

## Documentation Content

# IFC Account

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/stored_value_screen_1.htm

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
IFC Account

The IFC Account screen allows you to quickly access and manage a stored value account for an existing guest. You can access the IFC Account screen from the Reservation Options or Billing Options screens.

When a stored value interface (SVS, XML, DLS, MSC, or POS) is active and the IFC > Display Stored Value During Checkin application parameter is set to Y, the IFC Account screen appears as part of the normal Check In process. The IFC Account Screen also appears when selecting the SV Redeem button on the Billing screen and paying with a gift card.
IFC Account Screen

By default, the name of the guest on the reservation appears in the Name field. From this screen, you can create a new account, add value to an account, add additional guests to the account, and edit additional account details.
Fields

Name. The last name of the guest.

First Name. The first name of the guest.

Type. Select the down arrow to choose the Stored Value Interface that is being used.

Stored Value. Select this check box to indicate whether this is a stored value (prepaid) account or not. If left unchecked, an RFID band will be created so this check box must be selected if not used in conjunction with RFID.

Note: If the account number entered is attached to a gift card, then this check box will automatically be selected.

Amount. The value of the account. If paying by a gift card, then this column is displayed after the Balance column and enter the amount to apply to the gift card.

Account Number. The account number.

Balance. Available when paying with a gift card from the Billing screen, after the account number has been entered and the column has been tabbed out of, this field will automatically be populated with the balance that is on the gift card.

PIN. The PIN can be entered before sending out a balance inquiry, and the PIN is included in the message sent. The PIN column is only visible when configured in the IFC configuration and when the vendor supports it.
Buttons

Add. Add a value to an existing account, or add an additional name to the account.

Edit. Access the Stored Value Account Maintenance screen to edit additional account details.

Notes: When paying with a gift card in a cross-currency situation, upon selecting the OK button, the SVS Interface verifies that a currency conversion is needed and performs the conversion at the time the gift card authorization processes. After a successful SVS redemption and the conversion has completed, then a message appears about the amount redeemed, balance on card, card currency, and the conversion rate used. The information is saved with the transaction for it to print on the folio in the Reference field, along with the last 4 digits of gift card number.

See Also

Stored Value Program
Check In
Reservation Options
Billing Options
