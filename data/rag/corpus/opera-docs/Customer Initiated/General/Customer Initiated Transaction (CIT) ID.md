# Customer Initiated Transaction (CIT) ID

**Topic**: Customer Initiated
**Category**: General
**Source**: Customer Initiated\General\Customer Initiated Transaction (CIT) ID.md
**Generated**: 2025-10-09T10:55:17.576Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Customer Initiated

---

## Documentation Content

# Customer Initiated Transaction (CIT) ID

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/customer_initiated_transaction_id.htm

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
Customer Initiated Transaction (CIT) ID

When the IFC > Payment Service Directive application parameter is set to Y, OPERA saves the Customer Initiated Transaction (CIT) ID contained in the inbound OXI reservation messages with credit card data.

The following OPERA screens will send out the saved CIT ID with the initiated credit card transactions to the Payment Partner. When there is no saved CIT ID, it can be included in the responses and will be saved in OPERA:

Deposits
Payments
Reservation Main
Credit Cards Authorization
Post It Payments
Passer By Payments
Accounts Receivable PaymentsOXI Incoming Messages for New or Update Reservation

When OXI sends a New Reservation or an Update Reservation message to OPERA that contains credit card information with a CIT ID, OPERA stores the CIT ID along with the credit card payment information. The incoming OXI message to OPERA includes the CIT ID in the ElementType name="resCitId."
Viewing the CIT ID in OPERA

OPERA PMS users can view the CIT ID in the Reservation Changes Log's NEW RESERVATION and UPDATE RESERVATION action types by navigating to Reservation > Options > Changes Log. The CIT ID is read-only.
