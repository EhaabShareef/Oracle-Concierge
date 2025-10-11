# Out of Order Service Reasons

**Topic**: Out Order
**Category**: General
**Source**: Out Order\General\Out of Order_Service Reasons.md
**Generated**: 2025-10-09T10:55:23.413Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Out Order

---

## Documentation Content

# Out of Order/Service Reasons

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/out_of_order_reasons_1.htm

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
Out of Order/Service Reasons

When the Rooms Management>Out of Order and Rooms Management>Out of Service application functions are active, OPERA provides two options for identifying a room that is unable to be sold because of damage or pending maintenance: OOO (Out of Order) or OOS (Out of Service). The difference between the two options is whether or not the total number of rooms is included in the property’s availability, thereby affecting the occupancy percentage.

If a room is placed Out Of Order, it is not available to the front desk clerks for assignment. It will also be removed from the total room availability counts. This effectively reduces the total number of rooms in your property. Therefore, for the period the room remains out of order, 100% occupancy is calculated using only the remaining rooms. For example, if your property has 100 rooms and you place 5 rooms out of order, 100% occupancy is 95 rooms – not the normal 100 rooms.

If a room is placed Out Of Service, it can be available to the front desk clerks for assignment and it remains in the total room availability counts. This means that the occupancy percentage is calculated by including out of service rooms in the total number of rooms in the property. Front desk agents can return out of service rooms to availability once room repairs are completed.

To configure out of order and out of service reason codes, select Configuration>Rooms Management>Out of Order Reasons.
Out of Order/Out of Service Reasons Screen
Search Criteria

Template/Property. When the OPP_MHOT Multi-property add-on license code is active, out of order and out of service reason codes may be set up as templates that can then be copied to multiple properties. To set up templates, select the Template option button. To configure and edit reasons for specific properties, select the Property option button and choose the property to configure reason codes.

Property. Available when the OPP_MHOT Multi-property add-on license is active and the Property option button selected. Select the down arrow to choose a property to review or edit reason codes.

Status. Select the down arrow to display either the active or inactive reason codes.
Search Results Grid

X. Available for Template display only. An X in this column indicates that the reason code has been selected for the Copy action. Use the All and None buttons to select or un-select all reason codes.

Reason Code. Reason codes within the Rooms Management>Housekeeping module for both out of order and out of service rooms to explain the room maintenance request. For example, LIG for "Replace broken light" or ACC for "Adjust too cold A/C".

Description. A descriptive explanation for the code. For example, "Replace broken light" or "Fix leaking basin". When you create a maintenance request, you can add free text to describe the maintenance request in more detail.

Seq. Number that determines position of the item in listings.
Adding or Editing a Out of Order/Out of Service Reason

When the OPP_MHOT Multi-property add-on license is active, reason codes can be created only for Templates. Once the reason code is copied to the properties, the code may be edited as necessary for the individual property.

The Out of Order Reasons - New or Out of Order Reasons - Edit screen displays the following information.

Reason Code. Code that explains the reason the room is under maintenance.

Description. Descriptive explanation for the reason code.

Display Sequence. Number that determines position of the item in listings. Reason codes that do not have a sequence number will be listed in alphabetical order following those codes that have a sequence number assigned.

Inactive. If this box is check marked, the reason code becomes inactive and will not appear as a selection option when placing rooms Out of Order or Out of Service.
Copying Reason Codes

When the OPP_MHOT Multi-property add on license is active, you may copy reason codes from the Template to the properties. Once coped to a property, the code may be edited as necessary. To copy reason codes, select the codes you want to copy by placing an X in the X column. Then select the Copy button. From the Properties LOV, choose the target properties and select OK.
