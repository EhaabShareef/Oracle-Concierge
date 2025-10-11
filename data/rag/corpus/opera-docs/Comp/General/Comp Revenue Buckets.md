# Comp Revenue Buckets

**Topic**: Comp
**Category**: General
**Source**: Comp\General\Comp Revenue Buckets.md
**Generated**: 2025-10-09T10:55:16.494Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Comp

---

## Documentation Content

# Comp Revenue Buckets

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gaming_comp_revenue_buckets.htm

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
Comp Revenue Buckets

When the Comp Accounting license (OPP GCA) is active, transactions linked to comp transaction codes (see Comp Transaction Codes for details) can be assigned to comp revenue buckets. If the multi-property license (OPP MHOT) is active, comp revenue buckets can be set up for each property, or copied to other properties.

To set up comp revenue buckets, select Configuration > Comp Accounting > Comp Revenue Buckets. The Revenue Bucket Codes screen appears.
Search Criteria

Property. If the OPERA multi-property license (OPP MHOT) is active, select the down arrow to choose the property to set up revenue buckets.

Revenue Bucket Type. Select the down arrow to choose the revenue bucket type. The following comp revenue bucket types are provided with SID data.

COMP - This revenue bucket type contains revenues associated with comp transactions codes. It is used to identify revenues associated with comp transactions in reports and exports.
BILLING - This revenue bucket type may contain revenues associated with both comp transaction codes and standard transaction codes. This bucket type can be used to separate comped transactions from charged transactions on the Billing Summary screen.Fields

X. An X in this column indicates that this code has been selected for copying. Use the All button to select all codes. Use the None button to un-select all codes.

Code. The comp revenue bucket code.

Description. A description of the comp revenue bucket code.
Adding and Editing Revenue Bucket Codes

To create a comp revenue bucket, choose the revenue bucket type you want to create from the Revenue Bucket Type drop down list; click New. To edit a revenue bucket, highlight a code and click Edit. The Revenue Bucket Codes - New or Edit screen appears.

Provide the following information and then click Save.

Revenue Bucket Type. The comp revenue bucket type appears in this field. For comp revenue bucket types, you cannot edit this field.

Note: Comp transaction codes and standard transaction codes must be included in a Billing revenue bucket type if the charges to these transaction codes are to appear on the Billing Summary screen. See Billing Summary screen for details.

Code. Enter the code for the comp revenue bucket.

Description. Enter a description for the comp revenue bucket code.

Transaction Codes. Select the down arrow to display the Transaction Codes screen. Use this screen to select the transaction codes you want to include in this revenue bucket. The list of transaction codes you see depends on the revenue bucket's revenue bucket type. Comp revenue buckets of the BILLING type may include standard transaction codes and comp transaction codes. Comp revenue buckets of the COMP type include comp transaction codes.  (See Transaction Codes Screen for details.)

See Also

Revenue Buckets
Comp Transaction Codes
