# Business Block Cancel Tab

**Topic**: Business Blocks
**Category**: UI Reference
**Source**: Business Blocks\UI Reference\Business Block Cancel Tab.md
**Generated**: 2025-10-09T10:55:15.404Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Blocks

---

## Documentation Content

# Business Block Cancel Tab

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_block_cancel_tab_1.htm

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
Business Block Cancel Tab

To access the Business Block screen, select Reservations > Blocks > Business Block from the main menu. The Business Block Search screen appears. When the OPS<version number> OPERA Sales and Catering license is active, select Business Management > Business Block from the main menu to display the Business Block Search screen. To create a new Business Block from the Business Block Search screen, select the New button to display the Business Block screen. To edit an existing business block, highlight your choice and select the Edit button.

When you select the Business Block Search screen Edit button to open a canceled business block, the Cancel Block screen, described in Canceling a Business Block, below, appears. This screen shows you the cancellation number and the cancellation reason.
Canceling a Business Block

To change the booking status to Lost or Cancelled, select the Status field down arrow and choose the Lost or Cancel status; select the Save button. The Cancel Block screen appears.

Note: When the catering status on a block header is changed to a return to inventory status (Cancelled or Lost), you are prompted verify if the attached events should also be turned to that same status.

Cancellation No. View-only field. Rooms section cancellation number.

Reason. Select the down arrow to choose the cancellation  reason. These codes are set up in Reservations > Codes > Cancellation Reasons. (This information is available on the Booking Cancellation report (rep_cancel_summary) and in data extraction.) The default description for the reason you choose appears in the text area. You can edit this text as necessary.

Destination. If the business is being taken to an alternate destination, select the down arrow to choose the destination. These codes are set up in Configuration > Reservations > Business Blocks > Destination Codes. (Information entered here is available on the Booking Cancellation report (rep_cancel_summary) and in data extraction.)

Property. Free form text entry field. Provide the name of the property or competitor brand business was lost to. (Information entered here is available on the Booking Cancellation report (rep_cancel_summary) and in data extraction.)
Business Block Screen Cancel Tab

The Cancel tab becomes active only when the Business Block has been turned to Lost or Cancelled. If this business block is under External Control, no changes are allowed.

Fields

Room Cancellation Number. Displays the cancellation number for the rooms portion of the reservation.

Rooms - Reason. View Only. When you change the Status (Room section) to Cancelled or Lost, OPERA will display the Lost and Cancellation screen. Use the drop down list to choose the appropriate reason why this Business Block (Room section) was lost or canceled. Once you have selected the reason, the Cancelled or Lost reason code will appear here. You do have the ability to change this reason if required.

Rooms - Comments. The description from the drop down list will appear here. The description from the Rooms- Reason drop down list selection will appear here. The comments are the description for the cancellation reason code selected. You can add additional comments in this field as necessary.

Note: When a business block has been canceled and is copied using the Business Block > Options > Copy function, the Destination and Property fields (below) will not be copied.

Rooms - Destination. Select the destination or venue to which this piece of business was lost. There should always be a choice of "Not Applicable" configured because many canceled pieces of business cancel outright. You would mainly use this field when you lose business. This field is activated at all times for the business block, not just when the status is changed to lost or canceled.

Property. Free form text entry field. Provide the name of the property or competitor brand business was lost to. (Information entered here is available on the Booking Cancellation report (rep_cancel_summary) and in data extraction.)

CXL Penalty. This field used to indicate an amount of money that was paid or is due to be paid on cancellation of the booking. This field is not included in calculations for any of the existing OPERA reports and can be modified prior to a cancellation or after a cancellation.

Catering Cancellation Number. Displays the cancellation number for the catering portion of the reservation.

Catering - Reason. When you change the Status (Catering section) to Cancelled or Lost, OPERA will display the Lost and Cancellation screen. Use the drop down list to choose the appropriate reason why this Business Block (Catering section) was lost or canceled. Once you have selected the reason, the Cancelled or Lost reason code will appear here. The reason can be completely different from the reasons a Room Block would be lost of canceled and can be changed.

Catering - Comments. The catering cancellation reason code’s description from the drop down list will appear here. Additional catering cancellation comments can be added.

See Also

Business Block Reservations
