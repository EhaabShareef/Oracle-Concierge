# Transaction Diversion Rules

**Topic**: Transaction
**Category**: General
**Source**: Transaction\General\Transaction Diversion Rules.md
**Generated**: 2025-10-09T10:55:28.133Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Transaction

---

## Documentation Content

# Transaction Diversion Rules

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/transaction_diversion_rules_26826.htm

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
Transaction Diversion Rules

The Transaction Diversion feature is available when the Cashiering > Transaction Diversions application function is set to Y. Transaction diversion is a process whereby postings against selected transaction codes can be automatically "diverted" to a pseudo room based on the membership type and level, or the VIP level associated with the reservation. (VIP functionality is available when the Profiles > VIP application function is set to Y.) Transaction diversion rules determine the conditions under which the posting will be diverted. For example, a transaction diversion rule could state that charges for Internet access are to be diverted to pseudo room 9020 for reservations that have a Platinum level Priority Club membership attached. Transaction diversion rules apply at the property level and are not applied to individual reservations.

You should be aware of the following:

The transaction diversion rule is validated only on the initial posting of the transaction, not upon transfer / adjust / split / refresh / routing, etc.
When transaction diversion applies to a reservation, transaction diversion rules will be applied to postings before routing.
When generates such as taxes apply to a charge made to a reservation, and that charge is covered by transaction diversion, the generates will be diverted to the applicable pseudo room along with the charge to the main transaction code. The Cashiering > Auto Transfer Generates with Main application parameter does not affect transaction diversion.
Transaction codes will display only revenue transaction codes excluding tax, package wrapper, package profit/loss and internal transaction codes. Routing codes will NOT be displayed here for selection.
It is not recommended that transaction codes that are defined for package elements be selected for transaction diversion rules. Nevertheless, if these transaction codes are included in a transaction diversion rule, and the package charge is posted to a reservation, the complete package charge is posted directly to the guest room. If you post a charge directly against the same transaction code, the posting will be diverted. However, where a package allowance applies to the package that includes the element having the diverted transaction code, no consumption against the allowance is ever recorded.
If for some reason the target pseudo room defined for a transaction diversion rule is not checked in at the time a qualifying posting is made, the posting will follow the normal process and be charged to the guest room. The Reference field on the Transaction Details screen will include a notation similar to the following: "Attempted trans. diversion <target_room_number> not checked in."  This notation will also appear on the guest's folio next to the charge that has been posted to the guest's room. If you prefer that the notation not appear on the folio, place the Reference notation inside square brackets. For example: [Attempted trans. diversion #9002 not checked in.]
A charge that has already been automatically diverted to a pseudo room can be transferred back to the guest room or any other room using normal charge transfer functionality.
Transaction diversion does not apply to passer-by postings because there is no reservation to which a membership or VIP level can be attached.
In the event there are routing instructions for a transaction code on the target room, the charge will be routed per normal routing functionality.
If at any point a transaction diversion rule is changed, existing postings per that rule are not modified, but all future postings will be affected.
All the transaction diversion rules must be a unique combination of VIP level or membership type/level, transaction code and pseudo room.
When viewing the diverted posting on the target room's Billing screen, the Billing screen Reference field will contain details pertaining to the room number and guest name from which the charge was diverted.

If a transaction is eligible for diversion but is not diverted due to the PM target room not being checked in, the Reference field will contain details as such.

Important: The sequence number of the rules determines the priority of which pseudo room the charge will be diverted to in the event there is a situation where the same transaction code is attached to a membership type/ level and VIP code and the reservation has this same membership type/level and VIP code. When posting is made OPERA will always validate against the diversion rules starting with the rule having sequence number 1 and continue to subsequent rules; whichever rule is satisfied first, the posting will be diverted to the defined pseudo room for that rule, provided the pseudo room is checked in. If the pseudo room is not checked in, the charge remains on the original guest folio.

In case of a POS check that could possibly contain multiple transaction codes, each of the transaction codes needs to be validated separately for transaction diversion.

If there are multiple memberships attached to the reservation (for example, a loyalty and FF membership), and there are transaction diversion rules for both membership types for the same transaction code, then when posting, OPERA looks at the rule with the lowest sequence number (that is, the highest priority) and posts to the associated PM room.
Creating and Editing Transaction Diversion Rules

To create a transaction diversion rule, select Configuration > Cashiering > Transaction Diversion Rules. The transaction Diversion Rules setup screen appears. This screen is a list of all the transaction diversion rules configured for a property.
Search Criteria

Property. Available when the OPP_MHOT Multi-property PMS add-on license is active. Select the down arrow to choose the property to search for transaction diversion rules.

Code. Enter the code for the transaction diversion rule you want to find.
Fields

Code. Code that identifies the transaction diversion rule. Up to 20 alphanumeric characters.

Rule Type. Membership or VIP type rule.

Rule. If a membership type rule, the membership type / level (if a level is applicable). If a VIP rule, the VIP level.

Target Room. Pseudo room to which postings will be diverted for the rule.

Sequence. Unique sequence number that determines the priority this transaction diversion rule has when determining which pseudo room the charges will be diverted to if the same transaction code is attached to a membership rule and a VIP rule, both of which apply to the same reservation.

To create a new transaction diversion rule, select the New button. To modify an existing transaction diversion rule, highlight your choice and select the Edit button. The Transaction Diversion Rule - New or Transaction Diversion Rule - Edit screen appears.

Code. Enter a unique code that identifies the transaction diversion rule.

Rule Type. Select the down arrow to choose Membership or VIP, depending on the type of rule you want to create. A membership type rule will apply only if the selected membership type (and, level, if you specify a membership level) is attached to the reservation. A VIP type rule will apply only if the selected VIP level is attached to the reservation.

Membership Type. Available if Membership is selected for the Rule Type.  Select the down arrow to choose from a list of membership types for the property.

Membership Level. Available if Membership is selected for the Rule Type and the Membership Type is configured with levels. Select the down arrow to choose a membership level from the list of membership levels for the selected membership type.

VIP. Available if VIP is selected for the Rule Type. Select the down arrow to choose from a list of VIP levels for the property.

Transaction Codes. Select the down arrow to choose transaction codes to be covered by this transaction diversion rule. The list of transaction codes does not include package wrapper transaction codes, generate transaction codes, package profit and package loss transaction codes, and internal OPERA transaction codes.

Target Room. Select the down arrow to choose the pseudo room to which postings for this transaction diversion rule will be diverted.

Note: All configured pseudo rooms are displayed in this list except the pseudo room that has been selected by the IFC > Default Posting Room application setting, if any.

Sequence. Enter a unique sequence number that determines the priority this transaction diversion rule has when OPERA must decide which pseudo room charges will be diverted to in the event that the same transaction code is attached to a membership rule and a VIP rule, both of which apply to the same reservation.
Example
Assume the following transaction diversion rules have been configured:
Sequence 1
Membership: FPC
Level: Gold
Transaction Codes:  5000, 5001, 5002
Target Room:  9050
Sequence 2
Membership: FPC
Level: Silver
Transaction Codes: 5000, 5001
Target Room: 9051
Sequence 3
VIP Code: 99
Transaction Codes: 5000, 5020
Target Room: 9052
If a reservation has a membership type of FPC, membership level Silver, and a VIP code 99 the following behavior would take place when posting a transaction to the guest room either directly in OPERA or through an external interface such as POS system or telephone call accounting system.
When a posting for transaction code 5000 is made to this guest room, this charge would be diverted to the room account 9051.
When a posting for transaction code 5020 is made to this guest room, this charge would be diverted to the room account 9052.
When a posting for transaction code 5002 was made to this guest room, this charge would remain on the guest room, as neither his membership type/level or VIP code included this transaction code.
When a posting is made via Fast Posting, Batch Posting, or Billing and the transaction is being diverted, a message is displayed to the user specifying the From room number and the To room number.
User Activity Logging of Transaction Diversions

A record having the following format is entered into the User Activity Log under the Posting Activity Group for diverted transactions.

DIVERTED TRN. CODE <transaction code> FOR <amount> <local currency> FROM <guest name> OF ROOM #<room no> CONF. #<confirmation no> TO <guest name> OF ROOM #<room no> CONF. #<confirmation no>

Show Me

 Transaction Diversion

See Also

Billing Screen
