# Credit Card Reader Devices

**Topic**: Credit Cards
**Category**: General
**Source**: Credit Cards\General\Credit Card Reader Devices.md
**Generated**: 2025-10-09T10:55:17.406Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# Credit Card Reader Devices

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/credit_card_reader_devices.htm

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
Credit Card Reader Devices

Select Configuration > Setup > Property Interfaces > Credit Card Interface > Reader Devices. The Reader Devices screen appears.

Reader No. The credit card reader device number.

Description. The description of the credit card reader device.
Adding/Editing Reader Devices

Select the New or Edit button to add or edit a credit card reader device. The Reader Devices - New or Edit screen appears.

Reader No. Enter a credit card reader device number. This number will be used when assigning the credit card reader device to use with the workstation.

Description. Enter a description of the credit card reader device (e.g., Magtek)

Track 2 Separator. Enter the character this device uses as a track two separator. Typically, this will be ";".

Name Separator. Enter the character this device uses as a name separator. Typically, this will be "^".

Exp. Date Start Character. Enter the character this device uses as an expiration start date character. Typically, this will be "=".

End of Track Separator. Enter the character this device uses as an end-of-track separator. Typically, this will be "?".

Secure Reader. Available when the CC Vault Function is active, select the check box if the attached credit card reader device is encrypted. Enter the appropriate details in the fields below to enable parsing the needed data from the encrypted string provided from the device. (The Credit Card Provider or Device Vendor may need to provide the details to be entered).

Start Data Separator. Enter the start delimiter defining the fields of encrypted data.

End Data Separator. Enter the end delimiter defining the fields of encrypted data.

ET1 FieldID/Position. Enter the ordinal number of the Field ID or the Position that holds the ET1 and Encrypted Track 1 data.

ET2 FieldID/Position. Enter the ordinal number of the Field ID or the Position that holds the ET2 and Encrypted Track 2 data.

KSN FieldID/Position. Enter the ordinal number of the Field ID or the Position that holds the KSN, Encryption Key Serial Number, and Transaction Counter data.

Encryption Format Code. Enter the code assigned by the Credit Card Provider for the encrypted data format for the swiped information.

Software ID. Enter the version number of the reader device software, as assigned by the device manufacturer (not mandatory except for HID Format Type). This is used as the default value to all workstations that have this Reader No. attached to it. (Workstation setup can define a specific Software ID for that workstation if needed).

Format Type. Choose the type of format used for the encrypted device. IDTECH is specific to the IDTech M130 device; POSITION indicates the needed encrypted data can be found in a specific position in the entire string; FIELDID indicates the needed encrypted data can be found in a specific field in the entire string; HID is specific to the Magtek DynaPro device.

See Also

Credit Card Vault
Workstations and Print Tasks
