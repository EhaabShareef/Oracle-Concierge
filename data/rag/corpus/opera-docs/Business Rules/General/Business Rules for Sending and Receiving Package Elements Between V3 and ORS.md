# Business Rules for Sending and Receiving Package Elements Between V3 and ORS

**Topic**: Business Rules
**Category**: General
**Source**: Business Rules\General\Business Rules for Sending and Receiving Package Elements Between V3 and ORS.md
**Generated**: 2025-10-09T10:55:15.485Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Rules

---

## Documentation Content

# Business Rules for Sending and Receiving Package Elements Between V3 and ORS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_rules_for_sending_and_receiving_package_elements_between_v3_and_ors.htm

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
Business Rules for Sending and Receiving Package Elements Between V3 and ORS

Receiving from V3 to ORS:

The Interface does not upload department codes (not used in the ORS).

ORS does not support:

Floating allowance per posting
Multiplier
Implement new Transaction code conversion table only for OXI-V6 interface:

The OXI_HUB Conversion Codes table Transaction Code must be setup if there is specific inclusive package for taxes that need to be included to a specific transaction code in ORS For message coming from V6 the Package Codes from External system must be converted to an existing ORS Transaction code.  The Inclusive column in the Transaction Code conversion must be set to be Y for Inclusive or N for not inclusive product.  (Currently Shangri-La exclusive function.)

The Product Code conversion table must be setup if the conversions are not (1 to 1) but are the same products.

There can be multiple Package codes in one record entry delimited by a (,) comma.

If there are multiple records in the conversion table with matching package codes the record with maximum number of matching codes should be used. Tax inclusive flag also should be retrieved from the matching record in conversion table.

Sending from ORS to V3:

Conversion records must be located using the transaction code and package codes in the conversion table should be send to V6.

In the PMS you may have the same package code existing many times; however, the ORS only supports a product code once.

See Also

Restrictions Supported by the V3 from ORS
Explanation_of_Business_Rules_for_Oversell
Business_Rules_for_Sending_and_Receiving_Profiles_between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Rates
Business_Rules_for_Sending_and_Receiving_Blocks_between_V3_and_ORS

Business_Rules_for_Sending_and_Receiving_Reservations_between_V3_and_ORS
