# Membership Devices

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Devices.md
**Generated**: 2025-10-09T10:55:21.778Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Devices

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mem_devices.htm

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
Membership Devices

Prerequisites
Permissions

The following permissions must be granted to the user:

MEMBERSHIP DEVICE DISABLE
MEMBERSHIP DEVICE ENCODE
MEMBERSHIP DEVICE INACTIVATE
MEMBERSHIP DEVICE REPLACE
MEMBERSHIP DEVICE VERIFYLicense Codes

Enable the OXI add-on license for OPX_KABAWS OPERA Kaba Membership Device Interface web service.
The Membership Devices feature enables the encoding of a membership number onto a device. Membership devices can be used in your primary membership program to reward your most valued guests. When configured, the device is used as a physical card on or off premises for guest charges and recognition. This enhances your membership program by providing a convenient way for primary members to consume all services and amenities offered throughout your brand. For details on how to configure devices, see Configuring Membership Devices topic.

Using the Membership Device screen, you can search for a profile with a primary membership type and perform the following operations:

Enable/Disable the member's device
Encode the member's card number onto the device
Inactivate the member's device
Replace the member's device
Verify and read back information from the member's device
Note: Devices can only be configured for primary membership types. See Configuring Membership Devices topic for more information on configuring these devices for primary members.

Select Membership > Devices to access the Membership Device screen.

Member Information

The below membership information fields are read only.

Name On Card. The name on the membership card.

Membership Type. The membership type.

Level. The membership level.

Membership Card No. The membership card number.

Joined Date. The date the member joined.

Expiration Date. The expiration date of the membership.

Device. The name of the member's device.

Device Disable. Indicates if the member's device is disabled.
Action

Action. Select the down arrow and choose from the following operations:

Enable/Disable - Select to enable or disable the device. If the device is already enabled, a Disable button will display. Select this button to make the member's device temporarily unavailable. A disabled device can be enabled again by selecting the Enable button.

Encode - Select to encode the membership card number onto the device. The string to be encoded is sent from OPERA to the device vendor via a web service. When the device is encoded, the device code will display in the Device Code field.

Note: The membership card number cannot exceed 8 digits or begin with zeros.

Inactive - Select to inactivate the member's device. An Inactivate button will display. Select this button to completely remove the device record from the member's profile.

Replace - Select to replace the member's device. This will replace the existing device code with a new code, while the suffix (last 2 digits) will indicate the number of times the device was encoded for this member (i.e., the first time the device is encoded, it will end with 01.) When replacing a lost device with a new number, the same device code will be encoded, but it will now end with 02.

Verify - Select to verify (read back) the information from the member's device. This action will send a verify command to the device vendor. When a response is received, the result will display in the informational panel located near the center of the screen.

Profile. Select the ellipsis button to open the Profile Search screen and search for a profile. The profile selected from the Profile Search screen will populate in this field.

Note: This is a "smart search" and will only display relevant profiles (i.e., only members for encoding and only existing device members for disable/enable/inactivate/replace).

Prefix. (Displays when Encode or Replace action types are selected.) Select the down arrow and choose a device prefix from the list of values. Device prefixes are used to identify devices and are configured from the Membership Device Prefixes screen.

Device Code. (Displays when Encode, Replace or Verify action types are selected.) The code auto-generated for the member's device when the device is enabled.
Process

Check. (Becomes active when Encode, Replace or Verify operation is selected.) Select to verify that the encoder is responsive.

Enable. (Displays when Enable/Disable operation is selected and the device is not currently enabled.) Select to enable a member's device.

Disable. (Displays when Enable/Disable operation is selected and the device is already enabled.) Select to disable a member's device.

Note: Enable and Disable are the only operations allowed in PMS. All others are OCIS only.

Encode. (Displays when Encode operation is selected and Check button is selected.) Select to encode the membership number onto the device. When encoded, the device will be registered for the profile.

Inactivate. (Displays when Inactive operation is selected.) Select to inactivate the member's device.

Replace. (Displays when Replace operation is selected and Check button is selected.) Select to replace a member's device.

Verify. (Displays when Verify operation is selected and Check button is selected.) Select to verify a member's device.

Clear. Select to clear all fields on the screen.

See Also

Membership Device Prefixes
Membership Types Setup and Maintenance
Configuring Membership Devices
