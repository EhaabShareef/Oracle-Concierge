# ALLOW ROUTING OF TAX TRANSACTIONS Application Setting

**Topic**: Allow
**Category**: Application Settings
**Source**: Allow\Application Settings\ALLOW ROUTING OF TAX TRANSACTIONS Application Setting.md
**Generated**: 2025-10-09T10:55:14.107Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW ROUTING OF TAX TRANSACTIONS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/taxrouting_yn_param.htm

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
ALLOW ROUTING OF TAX TRANSACTIONS Application Setting

Group.  CASHIERING

Type.  Parameter

Application.  PMS

Description.  Allow the Selection of Tax Transaction Codes when setting Room Routing or Window Routing.

Internal Name. TAXROUTING_YN

Property Determination. Do you want the ability to route tax transactions? The routing of tax transaction codes lets you automatically forward the charges for specific tax transactions codes to another guest's bill at the time of posting.

Activation / Inactivation Rules. 

ROUTING application function must be active to see this parameter.

When the Allow Routing of Tax Transactions parameter is inactive, then a message is displayed to notify the user that the tax transaction code can't be routed.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

 

Affected Areas

Menus / Screens / Fields.

Reservations > Options > Routing

Cashiering > Billing > Options > Routing

Reports & Report Forms.

cf_billing_instructions

Permissions.

ROUTING

ROUTING CODES

VIEW ROUTING

Other Areas.

<none>

Window Routing: Auto Transfer Generates with Main and Allow Routing of Transaction Codes

When Cashiering > Auto Transfer Generates with Main and Cashiering > Allow Routing of Tax Transactions application parameters are set to Y, for example if a charge is posted manually or via EOD on transaction code 1000 that has a generate on transaction code  8000, and if this reservation has a window routing only for transaction code 8000 to window 2, still the postings on 1000 and 8000 will remain together. The posting on transaction code 8000 will NOT be routed to window 2 at this time. The reason being the posting activity takes place on the main/parent transaction code 1000 and due to this the Cashiering > Auto Transfer Generates with Main parameter is applicable, which keeps the main/parent transactions and generates together.

If this window routing instruction is later modified and folios are refreshed, then the posting on transaction code 8000 will be routed to window 2 since now there is NO posting/ transfer/ routing activity taking place on the main / parent transaction code 1000 and due to this the Cashiering > Auto Transfer Generates with Main parameter is NOT applicable and only the Cashiering > Allow Routing of Tax Transactions is applicable.

If later on user selects either the main / parent posting or the generate posting and transfers / drags & drop etc to another window, then again the main / parent posting and the generate postings come together since Cashiering > Auto Transfer Generates with Main is set to Y.

This behavior is applicable irrespective of the TAX TYPE CALCULATION setting set to PROFILE or RESERVATION.
