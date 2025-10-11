# RESTRICT CREDIT CARD MANUAL ENTRY Application Setting

**Topic**: Restrict Credit
**Category**: Application Settings
**Source**: Restrict Credit\Application Settings\RESTRICT CREDIT CARD MANUAL ENTRY Application Setting.md
**Generated**: 2025-10-09T10:55:26.174Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Restrict Credit

---

## Documentation Content

# RESTRICT CREDIT CARD MANUAL ENTRY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/restrict_credit_card_manual_entry_param.htm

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
RESTRICT CREDIT CARD MANUAL ENTRY Application Setting

Group.  GENERAL

Type.  Parameter

Application.

PMS

S&C

ORS (Property)

OVOS

Description. Restricts manual entry of credit card numbers in the credit card number fields.

Internal Name. RESTRICT_CC_MANUAL_ENTRY

Property Determination. Users cannot enter the credit card number in the Payment Application from the keyboard, only from an encrypted reader device. Attempting to enter the second digit of the credit card number results in this message appearing: Manual entry is not allowed.

Activation / Inactivation Rules. 

The CC Vault Function is active and an encrypted credit card reader device is set up in Configuration > Setup > Property Interfaces > Credit Card Interface > Reader Devices.

Or

The CC Vault Function and the IFC > CHIP AND PIN application parameter are active.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

IFC > CHIP AND PIN application parameter

Affected Areas

Menus / Screens / Fields.

Credit Card Vault

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
