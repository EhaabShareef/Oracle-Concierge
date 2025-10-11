# Credit Card Transaction Log

**Topic**: Credit Cards
**Category**: General
**Source**: Credit Cards\General\Credit Card Transaction Log.md
**Generated**: 2025-10-09T10:55:17.414Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Credit Cards

---

## Documentation Content

# Credit Card Transaction Log

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cc_web_transaction_log.htm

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
Credit Card Transaction Log

The Credit Card Transaction Log is accessed from the Reservation or Billing options Credit Cards > Credit Card History button > Log button (or via Configuration > Setup > Property Interfaces > Credit Card Interface > Credit Card Configuration Setup screen > Log button) and is used to track all of the credit card transactions that have been processed for one or multiple properties. Information that is displayed here depends on which credit card vendor interface (Southern DataComm, Global Card Services, Merchant Link, etc) the property is using. Each vendor interface contains their own specific information in the request, response, and error and how this information is arranged in the transaction details.

Note: All the information displayed in this help topic is based on a property using the Southern DataComm (SDC) credit card vendor. If using another credit card vendor, then the transaction information will appear different than displayed here.

Transaction Log Search Criteria

Property. Available when the MHOT Multi-property add on license code is active and the CC Web Interface Transaction Log screen is accessed from the Credit Card Configuration Setup screen. Select the down arrow to choose the property to see credit card transactions.

Request Date. Type or select the Calendar button to enter the date the credit card transaction was requested.

Transaction ID. A Single Select LOV, select the down arrow to choose a specific transaction ID number to search for.

Resv Name ID. Select the down arrow to choose a specific reservation name ID to search for. When this screen is called from the Reservation Options > Credit Cards > Credit Card History path, the Resv Name ID defaults to the current reservation and cannot be changed. The records displayed here are related only to this reservation.
Transaction Log Search Results Grid

Trans ID. Transaction ID number automatically assigned to the credit card transaction.

Property. Property from which the credit card transaction was originated.

Resv Name. ID number assigned to the reservation.

Req. Date. Date the credit card transaction was requested by the property.

Request. Request information sent for the credit card transaction is displayed.

Resp. Date. Date the property received information back about the credit card transaction.

Response. Response information for the credit card transaction is displayed.

Session Info. At the time of the transaction, the session running when the transaction was created.

Error. When an error (e.g., a communications error) occurs with the transaction, specific details about the error are displayed in this column.
Transaction Details

The CC Log Details screen displays a diverse amount of information about the transaction request, response, and error, if on occurs during the process. Information that is displayed here depends on which credit card vendor interface (Southern DataComm, Global Card Services, Merchant Link, etc) the property is using. Each vendor interface contains their own specific information in the request, response, and error and how this information is arranged in the transaction details.

See Also

Credit Card Options
