# Promotion Codes

**Topic**: Promotion Codes
**Category**: General
**Source**: Promotion Codes\General\Promotion Codes.md
**Generated**: 2025-10-09T10:55:24.647Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Promotion Codes

---

## Documentation Content

# Promotion Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/promotion_codes.htm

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
Promotion Codes

Promotion Codes are used to configure, identify, and track promotional opportunities. This option is available when the Rates > Promotions application parameter is set to Y. When the OPI<version number>OCIS license code is active, promotion codes generate OCIS membership points. Two types of promotion codes can be configured and applied, those attached to reservations and those attached to profiles.
Reservation Promotions

When the OPP<version number>PMS license code and/or the OPR<version number>ORS license code is active (without the OPI<version number>OCIS license code), the promotion codes are attached to a reservation. A promotion can be for any outlet or amenity throughout the property and does not necessarily need to offer a room discount. When a rate code has been attached to a promotion code and the user performs a Rate Query (F5) and selects this promotion code, only the rate code attached to the promotion will be displayed. When making reservations, promotion codes are displayed to the user on the define Rate Query (F5) and the Reservation screens.Profile Promotions

When the OPI<version number>OCIS license code is active (with the OPR<version number>ORS license code), the promotion codes are attached to membership profiles. When the guest stays at a property, OPERA checks the member’s profile, stay record, the enrolled promotion code (date range), and the points calculation rules. Membership award points are then automatically applied to the membership transaction. An OCIS Profile Promotion Code Report is available that identifies profiles registered for a particular promotion code.
Profile promotion codes can be configured globally, per property, or for multi- properties and can be attached to different membership types. Profile promotion codes also provide members the opportunity to enroll themselves in a promotion program over the web, through APIs, without the need of an agent.
Preliminary Setup

Application Settings.

For reservation promotions, with PMS or ORS (not including OCIS), the Rates > Promotions (Activate Reservation Promotions Functionality) application function must be set to Y.
For profile promotions, when the OPI<version number>OCIS license code is active, the Membership > Membership Promotion Code (Enable Promotion Codes for Memberships) application parameter must be set to Y.
Promotion Group Setup. A promotion group (also referred to as a marketing program) is first created, then promotions are created to tie in with the promotion group. Because there are two types of promotions, there are two types of promotion group setups: reservation-based and profile-based.

For reservation promotions, a promotion group is first created by accessing Configuration > Rate Management > Promotions > Promotion Groups. Promotion codes are then created to tie in with each promotion group. See Promotion Groups.  
For profile promotions, the promotion code is called PROFILE, which is SID data. It is selected during promotion code configuration.Promotions Process Overview

Creating and applying promotion codes includes the following steps:

For reservation and profile promotions, configure a promotion code (description, active dates, etc.).
For reservation promotions, associate a rate code to the promotion code.
For reservation and profile promotions, copy the promotion code to a property (or multiple properties in the CRO).
For profile promotions, when the OCIS license code is active, you must attach the promotion code to the Membership Profile.
For reservation and profile promotions, apply promotion code rules to the points calculation.
Note: You can create both reservation and profile promotion codes if you have the appropriate license codes (ORS/OCIS). Only three promotion codes can be stored on a Stay Record, however. One promotion code is reserved for a Reservation Promotion and the remaining two are for Profile Promotions.

To begin creating promotion codes, select Configuration > Rate Management > Promotions > Promotions Codes. The Promotions Codes - Template screen appears. At the Promotion Codes screen, you configure the promotions and copy them to a property. When the screen first appears, all promotion codes and promotion group codes already configured appear (in ORS, all promotion group and promotional codes for properties within the CRO appear). This screen has typical template functionality. The Template option button is selected by default.
Search Criteria

Template. This field is visible when the OPP_MHOT OPERA Property Management Multi-Property Base (Cross Profiles/Configuration) license code is marked as Active. Promotion codes, as well as numerous other configuration codes, can be created using the generic template form. You create your codes on a generic template and then have the option of copying the codes to a single, multiple, or all properties attached to the CRO location. This generic template simplifies the repetitiveness and time spent on initial property data entry.

Note: A generic template assists the agent in creating data, which can be applied to multiple properties, thus reducing the time for repetitive data entry. These generic templates are used for creating promotion codes, room types, rate codes, marketing and source codes for example.

Property. This function defaults to the Template list of <codes> to assist you in copying them to other properties. Select the Property option button, and then a property from the property list to create, modify, or delete <codes> only at that property. Select a property from the list of values.

Show Inactive. Select to view only inactive properties in the search results.

Non-Limited Use Only. Select to only display promotion codes that are "Non-Limited Use," e.g., for non-coupon use only. Leaving this option clear will only display promotion codes that are not marked for limited use.

Promo Group. Enter a promotion group to view search results for that specific group.

Promo Code. Enter a promotion code to view search results for that specific code.

Rate Code. Select the down arrow and choose a rate code from the LOV to filter search results by the rate code.

Promo Name. (Available when the Rates > ENABLE PROMOTION NAME SEARCH application setting is set to Y.) Enter a partial or full promotional name to filter the search results by a specific promotion name.
Grid

Promotion Code. The alphanumeric code identifying the promotion.

Promotion Name. The name of the promotion.

Promotion Group. The associated promotion group that the promotion code belongs to. (Those promotion group codes for profile promotion are identified as having the promotion group of PROFILE. These were selected during promotional code setup.)

Booking Start. The selling start date for this promotion code.

Booking End. The selling end date for this promotion code.

Stay Start. The stay start date for which this promotion code may be used.

Stay End. The stay end date for which this promotion code may be used.
Buttons

Select All/None. (Available at the Template - Promotion Codes screen.) Select all promotions codes on the list or have all promotion codes unselected, where you can begin to select the codes individually. The selected promotions are used in conjunction with the Copy button.

Rates. Select to open the Promotion Rates screen and view all the rate codes associated to the promotion code. In PMS and ORS, you can select a rate code to filter the list by a rate code. In ORS, you can filter by property.

Copy. (Available at the Template - Promotion Codes screen.) Select this button to copy a promotion code to the appropriate property. When ORS is active, you can select multiple properties from the multi-property list or the ORS option to copy to all properties in the CRO.

New. (Available at the Template - Promotion Codes screen.) Select this button to create a new promotion code.

Edit. Select this button to edit an existing promotion code.

Note: If you select a promotion code that was created by an external system and the PROMOTIONS PROTECT parameter is set to Y, the promotion code is externally controlled and the Edit button will be labeled as “View.” When View is selected, the promotion code fields will be read-only and cannot be edited.

Delete. Select this button to delete a promotion code.

Note: If you select a promotion code that was created by an external system and the PROMOTIONS PROTECT parameter is set to Y, the promotion code is externally controlled and the Delete button will not be active.
Adding and Editing Promotion Codes

To create a new promotion code, select the New button. (New promotion codes may only be created from the Template - Promotion Codes screen. Once the template promotion code is copied to a property, it may be edited for that property.) To edit an existing promotion code, highlight your choice and select the Edit button. The Promotion Codes - New or Promotion Codes - Edit screen opens.

Note: When the PROMOTIONS PROTECT parameter is set to Y, a promotion code cannot be edited if it was created by an external system. When such a promotional code is selected, the fields on the Promotion Codes - Edit screen will be read-only.
Promotion Codes New or Edit Screen

Promotion Group. Select the down arrow to choose the promotion group that the promotion code belongs to. (If the promotion group will be associated with a profile promotion, the promotion group is identified as PROFILE. When creating a new profile promotion code, select the PROFILE promotion group from the SID data in the drop down list.)

Promotion Code. An alphanumeric code for the promotion. This code cannot be changed once the promotion code is saved.

Limited Use. Only available when the Rates > Parameters > Promotion Coupon Codes application parameter is set to Y. When coupons are linked to a promotion code, select this check box to make the use of the linked coupons "limited" by the number of coupons that are generated. Selecting this check box will also make the Coupons button available.

Name. The name of the Promotion.

Instructions. Enter one line of information. This information is available from the Promotion Details screen that is accessed from the Promotion List screen. To enter long information, use the Information field. This is also only displayed when the promotion code is viewed.

Category. Enter a category for the highlighted promotion code. You may enter any information, such as the membership program or level. This field is informational only and the system does not perform any validation.

Description. Enter the description of the promotion.

Membership Type. (Available only for profile promotions.) From the drop down list, select the membership type that this promotion code will be associated with. Once selected and copied to the property, the membership type cannot be changed.

Booking Start Date/End Date. (Available only for reservation promotion codes.) Define the selling start and end dates to determine the time frame this promotion code is active.

Stay Start Date/End Date. Define the stay dates for which this promotion code may be used.

Check In/Check Out Time. (Available only for reservation promotion codes.) Enter the times of check in and check out (for information purposes only).

Upgrade Allowed. (Available only for reservation promotion codes.) Select this check box if the promotion signifies a room upgrade (for information purposes only).

Authorizer. (Available when the OPP_GCA Comp Accounting add-on license code is active. Available at the Property level only.) Select the down arrow to choose a default Authorizer for the specific promotion code. Only authorizers that have a Status of Active are displayed in this list. The authorizer set in this field will automatically populate to the Authorizer field when the specific promotion code they have been assigned to is selected on the Reservation screen.

Information. Select the down arrow to enter free text comments that further describe the promotion code. This information is available from the Promotion Details screen that is accessed from the Promotion List screen.

Update Outside Booking Dates. Select this check box to edit a reservation with this promotion code after the booking date has passed. For example, a promotion code is created with a booking date of 04/01 to 04/30 and a stay date of 04/01 to 12/31. A user then creates a reservation using this promotion code for a stay date of 06/01. Even after the booking date has passed (04/30), the user can still make changes to the reservation.

Note: Only reservations with a promotion code that has this check box selected can be edited after the booking date has passed.

Benefits. (Available for selection when the Reservations > OPERA BENEFITS parameter is set to Y.) Select this option to make the Benefits button active for selection. See description of the Benefits button below.
Buttons

Benefits. (Available for selection when the Reservations > OPERA BENEFITS parameter is set to Y. The Benefits check box must be selected for this button to be active.) Select this button to attach a rate code and number of nights to the promotion code as a benefit. On the OPERA Benefits screen, select the down arrow and choose a rate code from the Rate Code LOV and enter a number of nights. Only one rate code can be attached to the promotion code. See Applying a Benefit Coupon to a Reservation for information on the full configuration process.

Coupons. (Only available when the Rates > Parameters > Promotion Coupon Codes application parameter is set to Y and the Limited Use check box is selected.) Select this button to generate unique coupon codes based on the promotion code and batch export them as a file. The coupons can be distributed to guests so that they can use them when making a reservation through the Web or directly with central reservations or the hotel. See "Coupon Codes" below for more information. To learn how to set up and generate coupons for promotion codes, see Generating and Exporting Coupon Codes.
Linking a Promotion Code to Payment Types

Only available when the Rates > Parameters > Promotion Linked to Payment Methods application parameter is set to Y for a property. Select the Payment button from the Promotion Codes New or Edit screen to open a Payment Types list of values and choose payment types to link to the promotion code. When a reservation is made using the promotion code, only the payment types linked to the code will display in the Payment field of the Reservation screen. When a credit card interface is installed, if a front desk agent swipes a different credit card from the one linked to the promotion code (e.g., a Visa instead of an AMEX), a warning message will display. Multiple payment types can be selected and linked to the promotion code.
Example:
Promotion Code SPECIAL AMEX is created and linked to payment method AMEX. When a user creates a reservation using this promotion code, the Payment field on the Reservation screen will only show AMEX payment method as available for selection. If the wrong payment type is swiped (e.g., Visa instead of Amex), the system will still validate the payment type but a "wrong payment type" warning will be displayed to the user.
View and Attach Rate Codes to the Promotion Code

Note: When the PROMOTIONS PROTECT parameter is set to Y, a promotion code cannot be edited if it was created by an external system. When such a promotional code is selected, it is externally controlled and the fields on the Promotion Rate Codes screen will be read-only.

Use this feature to make specific rates available when a promotion code is attached to the reservation.

Note: If a rate code has been attached to a promotion code and you perform a Rate Query (F5) in PMS and select this promotion code, only the rate codes attached to the promotion will be displayed.

To view, add, and edit the rate codes associated with the promotion code, select the Rate Code button from the Promotion Codes New or Edit screen. (This button is available for reservation promotion codes only.) The Promotion Rate Codes screen appears showing a list of the rate codes already associated with the promotion code. Select the New button to add a new rate code to the promotion code. Make your choice from the Rate Codes LOV that appears. In the Use Description field, enter the description of this rate code that you want to appear when you view the details of the promotion from the Promotion List screen.  To edit the rate code Use Description, highlight your choice and select the Edit button.
Promotion Code Routing

Select the Routing button to implement promotion code routing for this promotion code. (This feature is available when the OPP_GCA Comp Accounting add-on license code is active and the Cashiering > Routing application function is set to Y.) With promotion code routing, default comp routing instructions can be automatically added to the reservation when the promotion code is selected.

Note: Comp window routing (see Routing Transactions for details) may be applied to a reservation along with promotion code routing provided there is no overlap of transaction codes between the two routing instructions. Promotion code routed charges will be sent to the next available comp window (101 - 108) on the Billing screen; if no new comp window is available (i.e., if 101 through 108 are already defined), the default routing will not populate.

If promotion code routing has already been set up for this promotion code, the Promotion Routing screen appears. (Otherwise, the Promotion Routing - New screen appears.)

Note: Only one routing instruction may be configured per promotion code. Therefore, the New button is not available on this screen.

If the highlighted promotion routing details include a generic membership number, it is displayed at the bottom of the screen. The days of the week when the highlighted routing is available is also shown.

To edit the existing routing for this promotion code, highlight your choice and select the Edit button. The Promotion Routing - Edit screen appears.
Adding or Editing Promotion Code Routing

The Comp option button is selected by default when the Promotion Routing screen is accessed. This selection cannot be changed.

Entire Stay. By default, the Entire Stay option button is selected and the routing instruction will be in-effect for the entire stay of the current guest. The start date and end date of the guest's stay are shown in the Begin Date and End Date fields. These fields cannot be edited.

Other Dates. Restricts the transaction routing to a certain range of dates during the guest's stay or sets up daily routing instructions and routing limits for a reservation. This field cannot be edited.

Days of the Week. Select the check boxes for the days of the week the routing instruction should be active. The default is all days of the week. Promotion Routing is effective for a guest's Entire Stay and this cannot be modified here, but can be changed when the routing is attached to a reservation.

Routing Instructions per Day. Select this check box to generate a separate routing instruction for each day of the stay. This may be useful, for example, when you want the routing limit to apply to each day of the stay rather than to the entire stay or to a range of dates. See Routing Instructions Per Day in Routing Transactions for more information. This option is available when the Cashiering > Routing Limits application function is set to Y. The check box is selected by default if the Cashiering > Default Routing Instructions Per Day application setting is set to Y.

Authorizer. Select the down arrow to choose a default authorizer for this promotion code routing.  If no authorizer is selected here, you will be prompted to select an authorizer when this promotion code routing is applied to a reservation.

Account Number. The AR account number attached to the authorizer selected in the Authorizer field appears here. This field cannot be edited.

Auto Populate. Available if the Reservations > Autopopulation of Routing Instructions application parameter is set to Y. Select this check box to automatically add this promotion code routing to a reservation without prompting for a selection from the Routing Instructions screen unless there are other default routings available (e.g., default routings attached to a Company of Agent). If other default routing is available, or if the Auto Populate check box is not selected, the Routing Instructions screen appears, allowing you to select the routing you want to apply to the reservation.

Prompt. Select this check box to display the Routing Instructions screen when the reservation having this promotion code routing assigned is saved. The authorizer and other features of the routing instruction may be edited from this screen. See Routing Transactions for details.

Membership No. Available only when the Comp Accounting > Generic Comp Member No application parameter is set to Y. Select the ellipsis button to choose a generic membership number. Only generic profiles that have a membership number belonging to the member type defined in the Comp Accounting > PTS Membership Type can be used to provide generic membership numbers.

Transactions. Select the down arrow to choose the Comp Accounting transaction codes and/or routing codes that will be covered by this promotion code routing. If you have selected an authorizer, only the transaction codes/routing codes configured for that authorizer are available for selection.

Note: The number of transaction codes that can be selected can't exceed a total of 32767 total characters.

Window No. Select the down arrow to choose the comp window to which the transactions will be routed.

Comp/Coupon No. Identifying number for comps or coupons; when a charge is posted for this routing instruction, the number can be used to identify the charge on the guest's folio. In addition, the patron tracking system (PTS) can post against this number if the OPERA Gaming Interface license (e.g., OPX_BALL, OPX_ACRS, and others) is active. This field cannot be edited.

Note: Only one routing limit feature may be set up for a given date or range of dates: either a routing limit amount (entered in the Limit field), or a routing percentage (entered in the Percent field), or a number of covers (entered in the Covers field).

Limit/Used.  Available when the Cashiering > Routing Limits application function is set to Y (the default when the Comp Accounting OPP_GCA license code is active).  In the Limit field enter the total amount that you want to comp for the transaction codes and/or routing codes selected in the Transactions field. The Used view-only field shows the amount (if any) the guest has already charged that is associated with the transaction codes and/or routing codes you have selected for this comp instruction.

The amount entered in the Limit field cannot exceed the per-instance credit limit on the transaction codes configured for the authorizer who is approving this routing instruction. The authorizers limit for the selected transaction codes appears in this field by default. The Limit amount can be set lower than the authorizers per instance credit limit, but cannot go over it. (See Configuring Authorizers.)

When charges for which a comp routing instruction applies are made to the guests bill, the comped amount is automatically transferred to the comp window identified by the comp routing instruction. Should the charge exceed the amount specified by the Limit field on the Routing Instructions screen, the overage will automatically be routed to the guest's window 1 (also called the cash window).

Percent/Used. Available when the Cashiering > Routing Limits application function is set to Y (the default when the Comp Accounting OPP_GCA license code is active). Use this field to comp a percentage of the transactions associated with this routing instruction. For example, enter 10 in this field to comp 10% of each transaction. Generates such as taxes and service charges are also split by the designated percentage. The Used view-only field shows the amount (if any) the guest has already charged that is associated with the transaction codes and/or routing codes you have selected for this comp instruction.

Note: If a routing Percent is entered (rather than a Limit amount), the authorizer's per-instance limit is ignored. For example, assume comp routing is set up for transaction code 2000 and that the authorizer's limit for this transaction code is $100. Also assume that the routing Percent is set at 50%. If $400 is posted to the guest's bill, $200 will be sent to the comp window specified by the routing instruction.

Covers/Used. This field is available when the Cashiering > Routing Limits application function is set to Y. For interface (e.g., POS) postings only. Specify the number of covers the value of which is to be routed by this routing instruction.

When charges are made via an interface against any of the transaction codes included by the routing instruction, OPERA divides each charge by the number of covers specified by the interface. If the number of POS covers is greater than or equal to the number of covers specified here on the routing instruction, the per-cover charge is multiplied by the number of covers on the routing instruction and that amount is routed. If the number of POS covers is less than the number of covers on the routing instruction, the charge will not be routed.

Requested. When converting a comp request to a comp instruction, the requester's name appears here. If the authorizer has initiated the comp instruction, this field is not available.

Comments. Enter any relevant comments here.
Copy a Promotion to Another Property

To copy a promotion code and associate it with a property, select the Template option button. The Template - Promotion Codes screen appears.

Highlight and select the promotion codes you want to copy.
Select the Copy button. The Properties screen appears.
Select the property you want the promotion codes associated with and select the OK button.
Note: When the OPR<version number>ORS license code is active, you can copy the selected promotion codes to all properties in the CRO by selecting the ORS option from the LOV.

OPERA displays the message Successfully copied. The promotion codes are now available at the property level.Coupon Codes

Unique coupon codes can be generated based on a promotion code by selecting the Coupon Code button on the Promotion Codes screen. When the Coupon Code button is selected, the below screen will open.

Generation Option. Select the down arrow and choose a generation option for the coupon. The following options are available: Alpha-Numeric, Alpha, Numbers, or Custom.

Generate Number of Coupons. Enter the number of coupons you want to generate.

Coupon Length. (Unavailable when "Custom" is selected for the generation option.) Select the down arrow and choose a character length for the coupon code. You can choose a character length between 8 to 20 characters.

Prefix. (Only available when "Custom" is selected for the generation option.) Enter the prefix you want to use for the coupon code.

Suffix. (Only available when "Custom" is selected for the generation option.) Enter the suffix you want to use for the coupon code.

Exclude Characters. (Only available when "Custom" is selected for the generation option.) Enter the characters you want to exclude from the coupon code. You can separate the characters with a comma.

Format. (Only available when "Custom" is selected for the generation option.) Enter a supported character format. The supported characters are listed in the pane above this field. These are U - For Upper Alpha Characters, X - For Upper Alpha Numeric Characters, or N - For Numbers.

Status. The status of the coupon generation will display here. This will display a count for the number of coupons generated and a batch code for the coupon generation.

View. Select to view the details of the coupon generation.

Generate. Select this button to generate the coupons.
Viewing Coupons

Select the View button to open a viewing screen for coupons.

Batch Code. The batch code for the coupon generation.

Coupon Id From. The first coupon Id in the batch.

Coupon Id To. The last coupon Id in the batch.

Number of Coupons. The number of coupons created in the batch.

Date Created. The creation date for the coupons.

Inactivate Coupons. Select to open the Update Coupons screen and inactivate coupons.

Export Batch. Select to batch export the coupons as a file.
Updating Coupons

Select the Inactivate Coupons button to open the Update Coupons screen. From this screen, you can search for coupons and inactivate them.

Batch Code. The batch code for the generated coupons.

Coupon Code. Enter a coupon code to filter the search by a particular coupon code in the batch. You can also enter a wild card search. For example, you can enter a % sign followed by the first couple of digits or letters in the coupon code.

Coupon. The coupon code is displayed in this column.

Inactivate. This column indicates if a coupon is marked for inactivation. Double click on a coupon to mark it and select the Apply button to inactivate it.

Search. Select to search for a coupon code based on the criteria entered into the Coupon Code search field.

Inactivate. Select to inactivate all displayed coupons.

Apply. Select to only inactivate the coupons you have selected in the grid.

See Also

Membership Points Calculation Rules
Membership Promotions
Profile Membership Options
Generating and Exporting Coupon Codes
Applying a Benefit Coupon to a Reservation
Show Me

 Updating Reservation Outside Booking Date

 Applying a Benefit Coupon to a Reservation
