# Referral Leads

**Topic**: Referral Leads
**Category**: General
**Source**: Referral Leads\General\Referral Leads.md
**Generated**: 2025-10-09T10:55:25.441Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Referral Leads

---

## Documentation Content

# Referral Leads

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/27284.htm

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
Referral Leads

When the Lead>Property Lead Creation application parameter is set to Y, the individual properties can create and distribute referral leads to other associated hotels. A referral lead might, for example, be created from a lead distributed to the property via SFA that the property cannot itself accept, but which might be handled by another affiliated hotel in the same city. Or, a referral lead might be originated by a property itself when an inquiry is received that the hotel cannot accept, but which might possibly be appropriate for another nearby sister hotel.

Referral leads allow the originating hotel and the originating sales manager to be acknowledged for their part in business development, even though the originating hotel itself does not handle the business.

Referral leads can be created "from scratch" by the property, or existing bookings can be copied to create a referral block.

Note: When referrals are made to a remote property from an external Request for Proposal (RFP) vendor, such as StarCite, a hyperlink appears on the Business Block and Quick Business Block screens that has the label Launch StarCite. Select the hyperlink to directly access the RFP reply page where you can login and make updates to the appropriate RFP. See Adding, Sending, and Resending Leads for more information.The hyperlink is available when:

- The external RPF OXI (STARCITE) interface license is active for the remote property.
- The Menu URL Link is configured for the RFP vendor (i.e. StarCite) in Configuration>Setup>Menu URL Setup>Menu URL Links>RFP.
- OXI sends the URL components from the configured RFP vendor to the remote property.

Creating a Referral Lead from a New Business Block

When creating a new business block, the Referral check box is available until the business block is saved. When Referral is selected, the block Status field and the catering Status field automatically change to the referral status code (see Status Codes for details on configuring the referral status code) and the statuses can no longer be edited.

Upon saving the business block the Referral check box is no longer displayed. In addition, the Events button changes to Agenda, allowing the user to set up events as agenda items and the Leads button becomes available. Catering Attendees will automatically be filled with zero when the Referral check box is selected and a number of attendees has not already been entered. The Resv. button is not available for referral blocks.

Note: The property block owner defined in the Blocks>Main Property Block/Lead Owner application setting will be transferred to SFA via OXI and stored in a separate remote owner table, ALLOTMENT$REMOTE_OWNERS.

The Book Options menu includes the following buttons for referral blocks:

Activities
Attachment
Copy
Delete
Changes
Notes
Reports

The next step is to select the destination properties for the referral. See Referral Lead Screen, below.
Copying an Existing Business Block to Create a Referral Lead To Other Properties

Once a business block has been saved, you can no longer access the Referral check box to make it a lead referral. However, you can copy an existing business block to create a referral using the Copy button on the Block Options menu to open the Copy Business Block screen. Select the Copy as Referral check box. (Available when the Lead>Property Lead Creation application parameter is set to Y and the Blocks>Extended Copy Options application parameter is set to Y.)

When you select Copy as Referral, the Copy to Other Properties, Keep Same # of Attendees, and the Keep Same Group Profile options become unavailable on the Copy Business Block screen. As for a regular block copy, the room block is copied. Events are copied as agenda records (without a space designation), and event notes are created as agenda notes on the appropriate agenda record. The New Business Block Status field and the New Catering Status field automatically change to the REFERRAL status code. The business block will be copied with the REFERRAL status code in the Status field.

See Block Copy for additional details on copying blocks.

Whether you have created a new business block or copied an existing business block to create the referral, select the Leads button to open the Leads screen where you will select the properties to receive the referral.

Note: Referrals can be sent only as data leads, not email leads.

See Adding, Sending and Resending Leads for additional details on referral lead processing.
