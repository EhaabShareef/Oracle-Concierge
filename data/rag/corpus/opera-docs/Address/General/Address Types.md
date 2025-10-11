# Address Types

**Topic**: Address
**Category**: General
**Source**: Address\General\Address Types.md
**Generated**: 2025-10-09T10:55:13.806Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Address

---

## Documentation Content

# Address Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/address_types_2.htm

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
Address Types

Select the Configuration > Profile > Address Types set up option to manage address types for a property or chain. Just like multiple telephone numbers, multiple addresses can also be stored on a profile. For an individual guest you may want to record the home address. For a company, you may want to record their physical street address for shipping and a P.O. box address for billing, etc.

Certain address types are configured as part of the OPERA distributed product (these kinds of supplied data are sometimes called SID data) and cannot be deleted.

PROTECTED - This address type is used when the OPERA Gaming Interface (OPX_GA2) is active and is automatically applied to addresses sent to OPERA from the player tracking system (PTS). A protected address cannot be changed from within OPERA.

HOME - Home address.
BUSINESS - Business address.
BILLING - Billing address.
SHIPPING - Shipping address.
CONTRACT - Contact address.
AR ADDRESS - AR Address. Available when the CASHIERING > ACCOUNTS RECEIVABLE application function is set to Y.

Address Type. Enter the code used to represent an address type (HOME, BUSINESS, BILLING, SHIPPING). The address type cannot exceed 20 characters in length.

Description. Descriptive phrase that classifies the address type (Home Address, Business Address, Billing Address, Shipping Address).

Sequence. Assign a number that will be used to determine the position of this address type in lists of address types. Address types that do not have a sequence number assigned will be listed in alphabetical order following address types that have a sequence number.

See Also

Addresses
