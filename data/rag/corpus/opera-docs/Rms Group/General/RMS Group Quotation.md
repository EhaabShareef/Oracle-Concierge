# RMS Group Quotation

**Topic**: Rms Group
**Category**: General
**Source**: Rms Group\General\RMS Group Quotation.md
**Generated**: 2025-10-09T10:55:26.392Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rms Group

---

## Documentation Content

# RMS Group Quotation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/RMS_Group_Quotation_25313.htm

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
RMS Group Quotation

This functionality is available when the ORMS license code is active: OPO_<version number>, OPK_<version number>, or OPH_<version number>. Access the RMS Group Quotation screen by selecting the Analyze button from the Business Block and Quick Business Block screens (Reservations > Blocks > Business Block > Edit or Reservations > Blocks > Quick Business Block > Edit, or through Reservations > Blocks > Inquiry (Shift+F4). The RMS Group Quotation screen helps the reservation or sales agent analyze the benefits and cost for accepting a group reservation by displaying the recommended minimum group price and the displacement cost (sum of all room revenue that will not be able to be accommodated if this group is accepted).

Note: Configuration options in ORMS Configuration > Yield Category will provide additional displacement cost information on the RMS Group Quotation screen. The options include the Minimum Occupancy Cost and Yieldable and Non-Yieldable Walk Cost Factors. For more information, in ORMS ADF10 see Configuration Tab Yield Category, or for ORMS ADF11 (v5.0.02.03+), see ORMS Configuration Yield Category. If none of these options are configured in ORMS, the system uses the minimum hurdle rate for the Minimum Occupancy Cost, while the OTB Yieldable and OTB Non Yieldable displacement costs are not calculated for booked transient reservations.
Prerequisites

Access to the RMS Group Quotation screen does not require additional permissions, other than the permissions the user needs to access the Business Block and Quick Business Block screens:

BLOCKS > BLOCKS
BLOCKS > BLOCK VIEW
BLOCKS > BLOCKS EDITRMS Group Quotation Screen

The analysis on this screen is based on Opportunity or Displacement cost. It provides the user with a detailed view of the composition of the displacement cost for every date requested. The screen contains two main sections:

Summary - Summary of displacement cost for the entire block, including all yield categories, for the entire date range. When using the Offsets feature, the summary totals and cost will include the deducted offset percentages (percentage of room revenue deducted for items such as F&B, parking, etc. that lower the room cost). See the Offsets Feature description below.
Details - Details of displacement cost of the block by stay date and yield category.
The columns and rows highlighted in Red are indicators that the requested rooms outnumber the provided quotation rooms.

Viewing the RMS Group Quotation screen will tell the user exactly how many requested room nights:

Can be accommodated in rooms that are forecasted to remain empty and the displacement cost for those rooms.
Would displace forecasted Transient Yieldable demand and the displaced revenue for this demand.
Would displace forecasted Transient Non Yieldable demand and the displaced revenue for this demand.
Would displace already booked Transient Yieldable reservations and the displaced revenue for these reservations, as they would need to be walked.
Would displace already booked Transient Non Yieldable reservations and the displaced revenue for these reservations, as they would need to be walked.
The displacement for a block is done in the same order as mentioned above.
Selection Criteria

Block Code. (View only). Displays the block code of the block that is currently being viewed from the Business Block or Quick Business Block screen..

View by. (Available only when conflicts exist in the block. Otherwise, this LOV does not appear.) Conflicts are dates where already booked transient reservations (OTB Yieldable/OTB Non Yieldable) would need to be displaced or if not all requested rooms can be accommodated. These are highlighted in Red in the Summary and Details grids. The LOV contains two values: All and Conflicts. When All is selected, all details for the block are displayed. If you select Conflicts, the lower detailed section of the screen only displays the details for dates where conflicts exist.

 Note: The Summary section is not impacted by the View by selection of All and Conflicts, and will always contain the same data for the block.

Quote ID. (Filter). List of values that contains all Quote IDs that have ever been generated for the Block Code currently being viewed. The user can select any Quote ID to display the details of this analysis/quote. This Quote ID is also displayed in the lower left-hand corner of the screen for the selected Quote.

Quote ID. Quote ID assigned to each Analysis.
Note: A new Quote ID is generated when any of the following are modified:
- Begin Date
- End Date
- Number of Rooms
- Block Status
- Request Type (User/System)
- Request Date

Total Rooms. Total Number of rooms requested for the block at the time of running the Analysis.
Block Status. Status of Block at the time of running the Analysis.
Begin Date. Begin Date of the Block at the time of running the Analysis.
End Date. End Date of the Block at the time of running the Analysis.
Quote Date. Date when Analysis was run.
Quote Type. Type of Analysis. Values are either U (User) or S (System).
Note: S is not currently used as this was added for future use when the user will be able to automatically trigger Quotes. This functionality does not exist yet and therefore S will not appear in the Quote Type yet.

User. User who ran the Analysis.
Include Offsets. Selecting this check box will include any configured offset costs in the Summary totals and in the ORMS Group Quotation Report (Report button). When unchecked, no configured offset costs will be included. See Offsets Feature below for more information on configuring offset types.
Summary
Viewing the Rooms/Cost Summary

Viewing the first two rows and columns will give you a quick glance of the Rooms/Cost for booking the group.

Grand Total

Rooms Req. Number of Rooms Requested on the Block Grid for the selected Block ID/Yield Category and Date for the Cost Summary.
Rooms/Cost. The first value in the Rooms/Cost column indicates the total number of room nights for the block over its entire time span. The second number is the total displacement cost for the block.
Cost per RN/Yield Category

Rooms Req. Number of Rooms Requested, of picked up rooms for this Yield Category, on the Block Grid for the selected Block ID/Yield Category and Date for the Cost Summary.
Rooms/Cost. In the Rooms/Cost column, this is the average cost per Room Night for the block for rooms that have been picked up for this Yield Category, including all group stay dates.
Cost Per Room Night

Rooms/Cost. In the Rooms/Cost column, this is the average cost per Room Night for the block, including all group stay dates.
Note: If the Room Req. and Rooms/Cost columns are highlighted in Red, this indicates that there are more requested rooms (on the Block Grid) than there are available quotation rooms.
Details
Viewing the Rooms/Cost Details

The data beneath the Summary is detailed displacement cost per Stay Date and Yield Category, followed by the Rooms/Cost Sub-Total per day. This allows the Sales Manager to negotiate the best possible terms for the hotel and guest.

Date. Stay date of the block.

Yield Category. This column identifies the yield category being analyzed. The Yield Category row sums up the Rooms/Cost for all room types that belong to the specific yield category.

Rooms Req. Number of Rooms required on the Block Grid for the selected Block ID/Yield Category and Date for the Cost Summary.

Rooms/Cost. The first value indicates the total number of room nights for the block, date and yield category. The second value is the total displacement cost for the block, date and yield category.

Sub-Total. This row provides the total Rooms/Cost per day.

Note: If the Room Req. and Rooms/Cost columns are highlighted in Red, this indicates that there are more requested rooms (on the Block Grid) than there are available quotation rooms. Any date where not all requested rooms can be accommodated will be considered Conflicts and display in the View By LOV.
Example
For the number of rooms requested, 4 Deluxe rooms would need to be walked on March 27th.
A simple reduction of the grid from 45 to 41 Deluxe rooms on that first night would reduce the cost by 2,460.00, allowing the hotel to make the group more profitable or give the Sales Manager a greater negotiation range when trying to meet a budget he is presented with.
Viewing the Forecast and On-the-Books Summary

Fore Empty

Grand Total. The first value indicates the total number of requested Rooms that could be accommodated in rooms that are forecasted to remain unoccupied. The second value is the total displacement cost for these rooms at the Minimum Occupancy cost provided in the ORMS > Configuration > Yield Category configuration. If no value is configured for the 'Min Occ Cost', the minimum hurdle amount is used.

Cost per RN/Yield Category. This is the total average displacement cost per room night, of picked up rooms for this Yield Category, for the requested rooms that can be accommodated in rooms that are forecasted to remain unoccupied.

Cost per Room Night. This is the total average displacement cost per room night for the requested rooms that can be accommodated in rooms that are forecasted to remain unoccupied.
Calculation Scenarios
Scenario A - Min. Occ. Cost Value Configured

1. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is lower than the configured Min. Occ. Cost value, the Min. Occ. Cost value for the Yield Category would be used for the calculation of the Group Analysis.

2. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is greater than the configured Min. Occ. Cost value, the Promotional Hurdle value for the Yield Category would be used for the calculation of the Group Analysis.
Scenario B - No Min. Occ. Cost Value Configured

1. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is lower than the Lowest Hurdle Step value, the Minimum Hurdle Step value for the Yield Category would be used for the calculation of the Group Analysis.

2. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is greater than the Lowest Hurdle Step value, the Promotional Hurdle value for the Yield Category would be used for the calculation of the Group Analysis.
Fore Yieldable

Grand Total. Indicates the quantity and displacement cost for rooms that would displace future Transient Yieldable business if the block is booked.

Cost per RN/Yield Category. This amount indicates the total average displacement cost per room night, of picked up rooms for this Yield Category, for all rooms that would displace future Transient Yieldable business if the block is booked.

Cost per Room Night.	This amount indicates the total average displacement cost per room night for all rooms that would displace future Transient Yieldable business if the block is booked.
Fore Non Yieldable

Grand Total. Indicates the quantity and displacement cost for rooms that would displace future Transient Non Yieldable business if the block is booked.

Cost per RN/Yield Category. This amount indicates the total average displacement cost per room night, of picked up rooms for this Yield Category, for all rooms that would displace future Transient Non Yieldable business if the block is booked.

Cost per Room Night. This amount indicates the total average displacement cost per room night for all rooms that would displace future Transient Non Yieldable business if the block is booked.
OTB Yieldable

Grand Total. Indicates the quantity and displacement cost for rooms that would displace already booked Transient Yieldable reservations that could no longer be accommodated and would therefore need to be walked.

Cost per RN/Yield Category. Is the total average displacement cost per room night, of picked up rooms for this Yield Category, required to be accommodated by displacing Transient Yieldable business already on-the-books.

Cost per Room Night. Is the total average displacement cost per room night required to be accommodated by displacing Transient Yieldable business already on-the-books.
OTB Non Yieldable

Grand Total. Indicates the quantity and displacement cost for rooms that would displace already booked Transient Non Yieldable reservations that could no longer be accommodated and would therefore need to be walked.

Cost per RN/Yield Category. This is the total average displacement cost per room night, of picked up rooms for this Yield Category, required to be accommodated by displacing Transient Non Yieldable business already on-the-books.

Cost per Room Night. This is the total average displacement cost per room night required to be accommodated by displacing Transient Non Yieldable business already on-the-books.
Viewing the Forecast and On-the-Books Details

The Details section will display one line per Yield Category and Stay Date requested.

Fore Empty. The first value indicates the total number of requested Rooms for the date and Yield Category that could be accommodated in rooms forecasted to remain unoccupied. The second value is the total displacement cost for these rooms at the Occupancy cost provided on the Yield Category configuration or the minimum hurdle amount is used.

Note: If the Fore Empty displays *0 / 0.00 for a specific Yield Category/Date it indicates that the hotel is already overbooked in the specific Yield Category and for that date.

Calculation Scenarios
Scenario A - Min. Occ. Cost Value Configured

1. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is lower than the configured Min. Occ. Cost value, the Min. Occ. Cost value for the Yield Category would be used for the calculation of the Group Analysis.

2. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is greater than the configured Min. Occ. Cost value, the Promotional Hurdle value for the Yield Category would be used for the calculation of the Group Analysis.
Scenario B - No Min. Occ. Cost Value Configured

1. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is lower than the Lowest Hurdle Step value, the Minimum Hurdle Step value for the Yield Category would be used for the calculation of the Group Analysis.

2. When the Promotional Hurdle for the Analyzed Day/Yield Category has a value that is greater than the Lowest Hurdle Step value, the Promotional Hurdle value for the Yield Category would be used for the calculation of the Group Analysis.

Fore Yieldable. Indicates the quantity and displacement cost for rooms that would displace future Transient Yieldable business for the date and Yield Category if the block is booked.

Fore Non Yieldable. Indicates the quantity and displacement cost for rooms that would displace future Transient Non Yieldable business for the date and Yield Category if the block is booked.

OTB Yieldable. Indicates the quantity and displacement cost for rooms that would displace already booked Transient Yieldable reservations for the date and Yield Category.

Note: If the Walk Factor (Y) is set to 0 for that yield category (ORMS > Configuration > Yield Category), ORMS will not displace booked Yieldable reservations to accommodate group demand. NA will appear in the column indicating that displacement is not Not Available.

If not all requested rooms can be fulfilled for that date, the row will be highlighted in Red. This condition is considered a Conflict and is listed in the View By LOV.

Note: Guests In-House and Booked Groups will never be considered in a group analysis as displaceable business.

OTB Non Yieldable. Indicates the quantity and displacement cost for rooms that would displace already booked Transient Non Yieldable reservations for the date and Yield Category.

Note: If the Walk Factor (NY) is set to 0 for that yield category (ORMS > Configuration > Yield Category), ORMS will not displace booked Non Yieldable reservations to accommodate group demand. NA will appear in the column indicating that displacement is not Not Available.

If not all requested rooms can be fulfilled for that date, the row will be highlighted in Red. This condition is considered a Conflict and is listed in the View By LOV.

Note: Guests In-House and Booked Groups will never be considered in a group analysis as displaceable business.

Sub-Total. The Sub-Total is providing the Total per day for each column.
Example

In this example, the group request is for 34 rooms, 1 night, and all rooms are booked against room types that belong to the SUPERIOR Yield Category.
8 rooms are forecasted to remain empty for this date and Yield Category. The displacement cost for these 8 rooms is 1960.00, thus a 'Cost per Room Night' of 245.00 for this column of 'Fore Empty'.
25 more rooms are needed. To accommodate, ORMS displaces the 10 lowest revenue bookings from future Yieldable business. The displaced revenue is 12380.00 (495.20 average per night and room).
The total displacement cost for this group is 14,340.00 (12,380.00 + 1960.00)
The average displacement cost per Room Night is 434.55 (14340.00 / 33).
Buttons

Offsets. This button displays the Group Quotation Offsets screen where you can edit or delete existing offset types, and create new ones that will be included in the Summary costs if the Include Offsets check box is selected. See Offsets Feature below.

Report. Allows the user to print the current or any previous Analysis of this block. The data in this report also includes offsets if the Include Offsets check box is selected.

Offsets Feature

The Offsets feature helps you better analyze group displacement costs by providing a means to configure and apply offsets that are calculated as a percentage of room revenue and included as total costs in the Summary Type Rooms/Cost. Offsets are items (i.e. which may include F&B, Catering, and Parking) that generate revenue during the block reservation and therefore are deducted from the room cost. For example, if you have a cost of 1,000 dollars in the Summary Type Rooms/Cost area and you configure a new offset of 50% (which may include F&B, Catering, and Parking), and when the Include Offsets check box is selected, the Rooms/Cost will display as 500.

Five offset types are typically used for calculations: F&B, Catering, Rental, Parking, and Others. Users can configure other offset types for their own purposes.
Offsets can be applied to all blocks in the property or just specific blocks.
When in a multi-property environment, the configured offsets in one property (Property A) only apply to that property and not to Property B or C. Group Quotation Offsets Screen

When the Offsets button is selected, the (Property Name) Group Quotation Offsets screen appears.

When offsets have not yet been configured for your property's blocks, this screen is blank.
To create new offsets, select the New button. (See Creating Group Quotation Offsets below.)
When offsets have been created, the offsets configuration information displays on this screen. The offsets apply to all blocks at your property unless you manually make changes to the existing cost percentage (Cost %) or amount (Cost) data for the specific block you are currently working with. (See Editing Group Quotation Offsets, below.)Selection Criteria

Block Code. This field is read-only and displays the Block Code associated with the block from where you selected the Analyze button.

Show Inactive. Selecting this check box will display Offset Types which have been previously chosen to be Inactive at the Edit screen.

Grid

Note: A Def. Cost % and Def. Cost cannot be entered at the same time for an Offset Type.

Offset Type. The type of offset percentage used for group quotation calculations. There are typically five offset types used: F&B, Catering, Rental, Parking, Others.

Description. Description of the Offset Type.

Def. Cost %. The default cost percentage for the Offset Type that was created when the New button was selected and these values were entered on the New - Group Quotation Offsets screen (see Creating New Offset Types below). The Def. Cost % is the default value for all blocks at your property and can be updated for the block on the Block Header.

When these Def. Cost % values are created, they also display in the Cost % field which is what the system uses for actual offset calculations.
Cost %. The cost percentage that will be used for calculating displacement costs. These values are either identical to the Def. Cost % that impact all blocks or else may be modified to override the Def. Cost %, impacting the current block for which these were made. (see Editing Offset Types below).

Def Cost. The default cost amount that will be used for calculations for this Offset Type. The Def. Cost is the default value for all blocks at your property and can be updated for the block on the Block Header.

When these Def. Cost values are created, they also display in the Cost field which is what the system uses for actual offset calculations.
Cost. The cost amount that will be used for calculating the displacement costs. These values are either identical to the Def. Cost that impact all blocks or else may be modified to override the Def. Cost, impacting the current block for which these were made. (see Editing Offset Types below).

Seq. The numeric sequence of where the Offset Type appears in the list on this screen.

Total Cost %. The combined Cost % that will be used for displacement calculations in the Summary section.

Total Cost. The combined Cost that will be used for displacement calculations in the Summary section.
Buttons

New. Displays the New - Group Quotation Offsets screen where you can create new offset types and add their cost percentages. See Creating New Offset Types below.

Edit. Displays the Edit - Group Quotation screen where you can make edits to the existing Offset Type that will impact all blocks at your property. If you want to modify a Cost % that only applies to the current block, do not use this screen. Instead, follow another procedure described in Editing Offset Types, below.

Delete. Select this button to delete the highlighted Offset Type. The highlighted offset type can only be deleted if the Def Cost % and the Cost % are the same percentage value. If the Cost % has been modified for a specific block with a different value than the Def. Cost %, indicated by the cyan color in the Cost % field, this offset type cannot be deleted. The two fields must have the same values. See Delete Offset Types below.
Creating New Offset Types

Select the New button to access the New - Group Quotation Offsets screen. The Offset Type and values you enter here will serve as the default for all blocks.

Offset Type. Enter the type of offset you want to add, such as F&B, Catering, Rental, Parking, or Others.

Description. Enter the description of the Offset Type.

Def. Cost %. Enter the default cost percentage you want to use as the percentage of room revenue for offset calculations. You may use values between 0% and 100%. The Default Cost % plus room revenue calculations display in the Summary Rooms/Cost section. When a value is entered for this field, the Def. Cost field will become inactive and a value cannot be entered for that field.

Def. Cost. Enter the default cost amount, with decimals, you want to use for offset calculations. The Default Cost plus room revenue calculations display in the Summary Rooms/Cost section. When a value is entered for this field, the Def. Cost % field will become inactive and a value cannot be entered for that field.

Flat. (Corresponds to the Def. Cost value) Indicates if the offset amount is a flat amount.

Per Room. (Corresponds to the Def. Cost value) Indicates if the offset amount is per room for the block.

Seq. Enter a number to indicate where in the sequence of the list you want this Offset Type to display on the Group Quotation Offsets screen.

Inactive. Select this check box if you currently want this Offset Type to be Inactive (it will not display on the Group Quotation Offsets screen and will not be used for calculations). When you want to make it active, highlight the Offset Type and select the Edit button from the Group Quotation Offsets screen. Deselect the Inactive check box.
Editing Offset Types

There are two types of editing that can be done to existing Offset Types per block.

1. The first is by selecting the Edit button from the Group Quotation Offsets screen. The Edit - Group Quotation Offsets screen displays where you can make changes to:

Offset Type Description
Def. Cost % - If this is the calculation the Offset Type has been configured with.
Def. Cost - If this is the calculation the Offset Type has been configured with.
Sequence
Active or Inactive status
The changes you make here will impact all blocks in your property. Select OK to save your changes.

Offset Type. This is read-only and identifies the current Offset Type.

Description. Enter a new description, if desired.

Def. Cost %. Enter a new default cost percentage, if desired. You can use values between 0% and 100%. When making changes to the Def. Cost %, keep in mind that this field also populates the Cost % on the Group Quotation Offsets screen with the same value (this is what is used to calculate offset percentages).

Def. Cost. Enter a new default cost, with decimals, if desired. When making changes to the Def. Cost, keep in mind that this field also populates the Cost on the Group Quotation Offsets screen with the same value (this is what is used to calculate offset amounts).

Flat. (Corresponds to the Def. Cost value) Indicates if the offset amount is a flat amount.

Per Room. (Corresponds to the Def. Cost value) Indicates if the offset amount is per room for the block.

Sequence. Enter a new sequence number, if desired, to assign it a new position on the list.

Inactive. Select or deselect this check box to make the Offset Type Active or Inactive, as desired.

2. The second type of editing can be done only to the Cost % or Cost. You would choose to do this if you want the Cost % or Cost to be different from the Def. Cost % or Def. Cost only for the current block.

On the block whose Cost % or Cost you want to modify, select the Offsets button. The Group Quotation Offsets screen displays.
On the Group Quotation Offsets screen, do not select the Edit button. Instead, place your cursor in the Cost % or Cost field of the Offset Type row you want to change.
Make your modifications (you may use values between 0% and 100% for Cost % or enter the direct amount for Cost ) and select OK to save your changes and close the screen.
When you open the Group Quotation Offsets screen from the block where you made the modification, you will see the modified Cost % or Cost with a background color of cyan, identifying it has been changed. This cyan color and value will only appear on the block it impacts.

Deleting Offset Types

You may delete any Offset Type on the Group Quotation Offsets screen as long as the Cost % or Cost has not been modified. Simply highlight the Offset Type you want removed and select the Delete button. If the Cost % or Cost has not been modified, you will see a prompt asking if you are sure you want to delete. Select Yes if you are certain and the file will be removed from the system.
You will not be able to delete Offset Types whose Cost % has been modified (either on your current block or modified on another block). You will first have to ensure that the Cost % and Def. Cost %, or Cost and Def. Cost, are equal for that block. For example, if you are trying to delete an Offset Type whose Cost % or Cost has been modified at another block, you will not see the cyan color in the field on the current block and will not be aware that it cannot be deleted. When you highlight that Offset Type and select the Delete button you will receive the prompt asking if you are sure you want to delete. Select Yes as you normally would. In this case, however, you will receive another prompt telling you that the record cannot be deleted. This indicates that the Offset Type Cost % or Cost has been modified at another block.
To enable the Offset Type to be deleted, return to the block where the Cost % or Cost modification was made.
Select the Offsets button to open the Group Quotation Offsets screen.
Place your cursor in the cyan-colored Cost % or Cost field and either enter the same percentage that is in Def. Cost % or Cost, or tab out the existing entry. Select OK to save your changes and close the screen.
Open the Group Quotation Offsets screen again and the Def. Cost % and Cost %, or Def. Cost and Cost, match. You will now be able to delete the Offset Type by highlighting the row and selecting the Delete button.
See Also

ORMS Configuration Tab Yield Category (ADF10)
ORMS Configuration Yield Category (v5.0.02.03+ ADF 11)
Business Block Reservations
Quick Business Block Rooms Tab
Inquiry (Shift+F4)
