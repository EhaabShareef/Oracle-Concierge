# Merge Leads Manually in SFA

**Topic**: Merge Leads
**Category**: General
**Source**: Merge Leads\General\Merge Leads Manually in SFA.md
**Generated**: 2025-10-09T10:55:22.010Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Merge Leads

---

## Documentation Content

# Merge Leads Manually in SFA

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sfa_merge_lead_manually.htm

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
Merge Leads Manually in SFA

Leads functionality is available when the Lead > Lead Functionality application function is set to Y. When the application parameter Lead > Do Not Allow Data Leads is active for a remote property, you can select the Merge button from the SFA Block Options Menu (SFA > Business Management > Business Block Search > Options or Business Block > Options) to manually merge a regular booking with a lead. Once merged, the regular block is linked as a sub-block to the Lead Master.

Note: The manual merge process is only available for regular blocks in SFA (OPF<version number>SFA), not from the property level. It is not available for Master/Sub structures. Nor is merging leads possible for leads that have been sent using the data communication method.

Note: It is possible to switch automatic merging of bookings into existing leads off or on in SFA. When the application parameter Lead > Automatic Lead Merge is set to Y, then incoming bookings from remote properties will automatically be merged into their corresponding leads provided the booking dates and block code are EXACTLY the same for the booking and the lead.

If the application parameter Lead > Automatic Lead Merge is set to N, the incoming bookings with the exact same dates and exact same block code as an existing lead will fail in OXI-HUB with a message indicating that the booking and lead could not be merged due to the application parameter value being N.

For information on automatic merging of leads with bookings, see the Leads Screen (LEADRECV).

After selecting the Merge button from the SFA Block Option menu, the screen for selecting leads appears "Please select a lead to merge with booking..." On this screen, you will search for the lead that the booking resulted from and merge the booking to it. All booking details are retained, but the lead owner initials will be applied to the booking.
Search Criteria

Property. When in a multi-property environment, select the down arrow to choose the property for the leads you want to identify.

Start Date. Select the date when the booking will be arriving or leave it blank to search all dates.

Lead Status. Select the down arrow to choose the current lead status of the leads you want to identify:

PEL (Pending Lead) - The lead has not yet been sent; or the lead has been sent but not yet replied to (no Reply Status) by the recipient; or the lead has been replied to and accepted (ACL Reply Status) but the business has not yet been awarded to any of the lead recipients who accepted the lead; or the lead has been replied to and Turned Down (TDL Reply Status) by the lead recipient.
Note: When the flag Send Leads as Bookings is checked on the (Property Details - Hotel Contacts tab), Leads for the appropriate property will immediately convert to bookings and the receiving property gains full control. Any changes made to the booking at the property level will initiate Business Events that will communicate these changes back to SFA.

CFL (Confirmed Lead) - The lead has been replied to and accepted by the recipient (ACL Reply Status); the RSO has awarded the business to this lead recipient.
LSL (Lost Lead) - The lead recipient accepted the lead (ACL Reply Status), but the business was awarded to another lead recipient who also accepted the lead.
Reply Status. Select the down arrow to choose the current lead reply status of the leads you want to identify:

ACL (Accepted Lead) - The property will accept the business proposed by the lead. If the Status field shows PEL, the business has not yet been awarded.  If the Status field shows CFL, the business was awarded to this property. If the Status field shows LSL, the business was awarded to another property which accepted the lead.
TDL (Turned-down Lead) - The property will not accept the business proposed by the lead.
Owner. Select the down arrow to display a list of user IDs. From this list you may choose the ID of the user whose leads you want to identify (that is, the user who is the owner of the business block with which the leads are associated).

Due On. Use the calendar tool to select the reply-by date for the leads you want to identify. You may also type the date in this field. A search for Leads based on this criteria will return results equal to or greater than the date selected. The default for this field is the current business date. To include leads without due date in the search results, this field must be left blank.

Tour Code. Available if the Blocks > Tour Series application function is set to Y. Enter all or part of a tour code to display all leads related to that tour series.

Tour. Available if the Blocks > Tour Series application function is set to Y. Select this check box to display all leads associated with a tour series.

New. Select an option button to control the search for new leads.

Yes - Display new leads.
No - Do not display new leads.
Both - Display new leads and leads that are not new. (This is the default.)
Replied. Select an option button to indicate whether you want to identify leads to which a reply has been received.

Yes - Find only leads that have been replied to.
No - Find only leads that have not been replied to.
Both - Find both leads that have been replied to and leads that have not been replied to. This is the default.Read-only Upper Grid

Account/Contact. Company profile and contact associated with the highlighted lead.

Agent/Contact. Agent profile and agent contact associated with the highlighted lead.
Leads Screen Grid

Start Date. Date the booking will be arriving.

New. An X in this column indicates a new lead.

Lead Name. The name of the lead.

Comm. Communication method used for the lead.

Status. The current lead status. This can be one of the following:

PEL (Pending Lead) - The lead has not yet been sent; or the lead has been sent but not yet replied to (no Reply Status) by the recipient; or the lead has been replied to and accepted (ACL Reply Status) but the business has not yet been awarded to any of the lead recipients who accepted the lead; or the lead has been replied to and Turned Down (TDL Reply Status) by the lead recipient.
CFL (Confirmed Lead) - The lead has been replied to and accepted by the recipient (ACL Reply Status); the RSO has awarded the business to this lead recipient.
LSL (Lost Lead) - The lead recipient accepted the lead (ACL Reply Status), but the business was awarded to another lead recipient who also accepted the lead.
Sent. An X in this column indicates that the lead has been sent to the property identified in the To field.

Reply Status. The current lead reply status. This is the disposition of the lead following evaluation by the receiving property. Reply Status can be any of the following:

ACL (Accepted Lead) - The property will accept the business proposed by the lead. If the Status field shows PEL, the business has not yet been awarded.  If the Status field shows CFL, the business was awarded to this property. If the Status field shows LSL, the business was awarded to another property which accepted the lead.
TDL (Turned-down Lead) - The property will not accept the business proposed by the lead.
Replied. An X in this column indicates that a reply has been received for this lead.

Due On. The date by which a lead reply is expected from the receiving property.

Owner. The property that owns the lead.

Lead ID. ID number assigned to the lead for reference.

From. The property that sent the lead.
Buttons

OK. Highlight the lead you want merged with the current block and select OK. The next screen in the process appears "Manual Booking/Lead Merge" screen (see below).

Close. Close the "Please select a lead to merge with booking..." screen without merging a lead to a business block. You will return to the previous screen (either Business Block Search or Business Block).
Manual Booking/Lead Merge Screen

This screen appears after OK is selected from the "Please select a lead to merge with booking..." screen. It provides information about the selected booking and lead to be merged. From this screen the merge will take effect when the Merge button is selected.

Buttons

Merge. After reviewing the "Manual Booking/Lead Merge" screen, select the Merge button to merge the booking and lead. The block will be linked as a sub-block to the Lead Master.

Close. Select this button to close the "Manual Booking/Lead Merge" screen without merging and return to the "Please select a lead to merge with booking..." screen.

See Also

Adding and Sending Leads
Edit a Lead
Lead Notes
Reply to a Lead
Leads Screen
Meeting Agenda
SFA Leads Configuration
Business Block Options in SFA
