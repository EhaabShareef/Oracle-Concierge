# Inquiry (Shift+F4)

**Topic**: Inquiry Shift
**Category**: General
**Source**: Inquiry Shift\General\Inquiry (Shift+F4).md
**Generated**: 2025-10-09T10:55:20.801Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Inquiry Shift

---

## Documentation Content

# Inquiry (Shift+F4)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/inquiry_(shift+f4)_2.htm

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
Inquiry (Shift+F4)

When the application function Blocks > Inquiry is set to Y, select Reservations > Business Block > Inquiry in PMS, Business Management > Inquiry in S&C, or Shift+F4 to display the Inquiry Process screen. Use the Inquiry Process screen to search for the best availability for the client in a single property, or at multiple properties if the multi-property version of OPERA is installed. Inquiry search options allow you to search by specific dates or for a range of dates. Once you have located suitable dates, property, room type, and so on, you can use the Bus. Block button to convert the inquiry into a Business Block, (see Creating an Inquiry and Converting the Inquiry into a Business Block, below).

When the ORMS license code is active (OPO_<version number>, OPK_<version number>, or OPH_<version number>), you can also view ORMS group analysis from the Inquiry Result screen. This assists you in analyzing and quoting the best group rate to the customer and where you would not lose revenue that could have been achieved by occupying the rooms with Transient business. The same functionality is also available from the Quick Business Block and Business Block screens. For this topic, see the Inquiry Result Screen with ORMS License Active, below.

The Inquiry Process screen contains the following information.

Acct /Comp. The Company that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Company, you can do so from the Quick Profile Search screen.

Contact. The Company Contact that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Contact, you can do so from the Quick Profile Search screen.

Agent. The Agent that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Agent, you can do so from the Quick Profile Search screen.

Contact. The Agent Contact that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Agent Contact, you can do so from the Quick Profile Search screen.

Source. When the Profiles > Source application function is set to Y, the Source that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Source, you can do so from the Quick Profile Search screen.

Contact. When the Profiles > Source application function is set to Y, the Source Contact that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Source, you can do so from the Quick Profile Search screen.

Property. This feature is available if the OPP MHT2 or OPS MHT2 license is active. Choose the property to be searched. Otherwise, all properties meeting the other filter requirements will be searched.

Important! The application function Blocks > Master Sub Block will affect property selection in the following manner:

1. When a property is selected where the application function Master Sub Blocks = N:

    * All other properties will be unmarked.

    * It is not possible to mark any property with the application function Master Sub Blocks = Y.

    * When a property with Master Sub Blocks = N is selected it will be marked and any currently marked properties are unmarked.

2. When a property is selected with Master Sub Blocks = Y:

    * It will only be marked if a property with Master Sub Blocks = N is not already marked.

    * Once marked, it will be possible to mark other properties with Master Sub Blocks = Y.

Attractions. From the list, select attractions of interest. Properties will be limited by the criteria selected here.

Property Type. From the list, select Property Types of interest. Properties will be limited by the criteria selected here.

Property Features. From the list, select Property Features of interest. Properties will be limited by the criteria selected here.

Meeting Features. From the list, select Meeting Features of interest. Properties will be limited by the criteria selected here.

Marketing Region/City. From the list, select Marketing Regions or Cities of interest. Properties will be limited by the criteria selected here.

Next users may either inquire about exact dates (Fixed Date) or a range (Date Range) of dates using the corresponding option buttons. Availability will be queried based on the dates defined below.

Fixed Date

Start Date. Arrival date for the business block.

# Nights. The number of nights required for this group.

End Date. The departure date for this business block. This date is calculated based on Start Date and # Nights.

Alternate Dates 1 2 3. Alternatively acceptable Start Dates. Specific dates should be entered here, with up to 3 alternates if the client would be interested in more than one time frame. All specified time frames will be shown in the results.

Date Range

From. The start date of the range to search for suitable dates for the business block. This feature is useful, for example, if your client is uncertain of exact dates and you want to search throughout the specific date range. Either Start Dates or Range Dates can be selected.

To. The end date of the range to search for suitable dates for the business block.

# Nights Stay. The number of nights you want to search for in the above range.

Arrival Day. Select days of the week check boxes that are acceptable arrival dates for this business block. For example, if the group could only arrive on a Friday, select Friday.

Rooms per day. The number of rooms required per day. If the requirements are not the same for all days, enter the number required for the peak day.

Room Types 1 2 3. Each of these fields has a list of values attached. Select the Room Types you want to search for. If the OPP MHT2 Multi-Property (Cross Reservations) or OPS MHT2 Multi-Property (Catering Cross Selling) license code allowing you to switch between properties is installed and marked as Active, and you have selected a single property in the Property field, and you are in the S&C application, the S&C Room Types for the selected property will be displayed. If you select more than one property, or no property is selected, Global Room Types will be displayed. If you are in the PMS application, the PMS Room Types will be displayed when only 1 property is selected. You can choose up to 3 Room Types.

Note: When using the Inquiry screen in SFA only, the room type LOV will show the configured SFA room types if no property is selected. When applying the Inquiry room grid to the final business block, SFA room type mapping will be used to update the grid. This eliminates the need to configure and map SFA room types as well as global room types in SFA. In property based S&C systems the Inquiry screen uses Global Room Types and Global Room Type mapping when applying the inquiry grid to the final business block.

Note: When the ORMS license code is active, the Group Analysis is based on different Room Type factors.

- When no specific Room Types are selected on the Inquiry Process screen, the analysis is based on the Display Default Yield Category (as configured on the Yield Category Configuration screen in ORMS).

- If the hotel uses Generic Room Types functionality in OPERA, these rooms need to be assigned to a Yield Category in ORMS and the Group Analysis will be based on the selected Generic Room Types.

- If the hotel is using S&C and therefore also has S&C Room Types configured, ORMS will determine the Maximum Count of physical rooms per the S&C Room Type.

Percentage. If you mark this check box, the number entered in the next field will be considered a percentage for each Room Type calculated from the Rooms per Day field. If you do not mark this check box, the next field will be considered to be the number of rooms for each Room Type.

Function Space Availability. Users can determine specifics on meeting rooms and event space needs. When the Catering Events or Diary application function is active in a property or the Central Diary application function is active in SFA, it is possible to query Function Space Availability per property. In the Function Space Availability grid, enter the following event information to query for available event space.

Ev Type. This is a required field. Enter a value or use F9 to select from a configured list of Event Types.

Qty. This is a required field. Enter the number of this event type needed for this day, time and space time. For example, if the group requires 4 breakouts from 10 - 11, you need only enter the event one time here with a quantity of 4 and when the events are created 4 events with the same details will be created.

Day. This is a required field. Enter the day this event will occur. The Day can be any number from 1 up to the number of nights + 1.

Att. Enter the number of attendees for this event.

Space Type. This is a required field. Enter a value of use F9 to select from a configured list of Space Types. Each function space is configured with a space type and this is how we will determine which rooms are available for the requested time.

Setup. Enter a value or use F9 to select from a configured list of Setup Styles. This field is not mandatory, but if entered it will be used to filter the function space availability.

Start. This is a required field. Enter the required start time for this event. If the selected event type has been configured with a default start time that time will default here.

End. This is a required field. Enter the required end time for this event. If the selected event type has been configured with a default end time that time will default here.

A. Select this check box to check Availability of the event. The events listed here will be considered in the availability and booking processes. It is not possible to add a record here for the same day, space type, and overlapping times as an event that has already been added. However, when an overlap in these areas is required, unselect the A column and it will be possible to add the event. When unselected, Availability will not be checked for this event here, but the event will be created during the booking process.

Include Non Deducted. If selected, OPERA will consider as unavailable, space booked in a non-deduct status. When unselected, events booked in a non-deduct status will be considered as available to be booked.

Creating an Inquiry

Follow these steps to create an inquiry. The following section describes how to convert an inquiry into a business block.

Attach Account, Agent, Source, and/or Contact profiles, as appropriate. Instructions for attaching a profile are included below.

Attach a profile:
Select the ellipsis button at the end of the Acct/Company field. You will be taken to the Quick Profile Search screen with the Account Type of company already populated.
If you find the company you want to attach, select the check box the left hand side of the company then select the OK button.
If you do not find the company you want to attach, then press the New button to create a new profile and OK to save the changes and close the screen. Once saved the new account will appear on the Search Grid, select the Select button to attach the Account to the Inquiry.
If you have more than one type of profile attached, the primary Profile will appear on the screen; however, the ID Number field will be yellow indicating that there are multiple profiles attached.
Repeat the above for the Travel Agent, Source and Agent Contact and Source Contact.
Once you have attached the profiles, enter either a fixed set of dates or a range of dates.
Once you have entered the desired date information, enter a value in the "Rooms per Day" field.
Choose the required Room Types up to three (3).
Once you have chosen the 1st Room Type the flag labeled '%' (percentage) should be marked if the room type split is by a percentage. If left unmarked, the exact number of rooms per room type must be entered.
Select the Inquiry Grid button to form the room grid matrix. The grid shows:
Day. Then number of the day (e.g., Day 1, Day 2, etc.).
Total. The sum of the rooms per day.
Room Types. The number of rooms per day per Room Type.
Enter the event requirements in the Function Space Availability grid.
To find the availability for the required sleeping rooms and events, select the Availability button. The Inquiry Results screen opens with the attached profiles and a list of Periods Available based on the search criteria.
Inquiry Result Screen

The Inquiry Result Screen appears when you have selected the Availability button from the Inquiry Process screen. This screen shows the properties, available periods, and detailed availability information resulting from the inquiry. From this screen you can view the GRC, detailed availability (if the OPP<version number> PMS module is installed), Rate Code Availability, Function Diary or go directly to the business block creation process.

When the ORMS license code is active (OPO_<version number>, OPK_<version number>, or OPH_<version number>), you can also view the analysis in the grid for the cost and benefits of accepting a group reservation, with or without offsets. From here, you can also access the RMS Group Quotation screen for more detailed analysis.

Note: See below for the two different screens that display 1) for the Result Screen without ORMS License or 2) the Result Screen with ORMS License Active.

The Inquiry Result Screen contains the following Search criteria.

Acct/Company. The Company that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Company, you can do so from the Quick Profile Search screen.

Contact. The Company Contact that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Contact, you can do so from the Quick Profile Search screen.

Agent. The Agent that will be attached to the Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Agent, you can do so from the Quick Profile Search screen.

Contact. The Agent Contact that will be attached to Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Contact, you can do so from the Quick Profile Search screen.

Source. When the Profiles > Source application function is set to Y, the Source that will be attached to Business Block created from this inquiry. When you press the ellipsis button, the Quick Profile Search screen appears. To add a new Source, you can do so from the Quick Profile Search screen.
Property Grid

X. If this inquiry applies to more than one property, place an X in this column to display availability for the selected property in the Periods Available grid and the Detailed Availability grid.

Property. Property Code.

Type. Property type.

Name. Property name.

Rate Range. Room rate price range.

Location. Property location.

Features List. An X in any of these columns indicates that the property has the feature identified by the icon. Click on an icon to see its description above.
Periods Available Grid

Note: If this inquiry applies to more than one property, multiple properties will be shown in the Property grid. Place an X next to one of the properties to see the availability display for that specific property.

From/To. This section of the screen displays the period / date ranges that you have set from your search criteria. If you used the specific date ranges, these will be displayed here. If you have used the range query, you will see all the specified dates from that range, calculated from the # Nights and days of the week fields.

H (House). An indicator showing if there is house availability for the requested number of sleeping rooms, dates and property.

A (Allowance). An indicator showing if there is sales allowance availability for the requested number of sleeping rooms, dates and property.

S (Function Space). An indicator showing if there is function space availability for the requested space requirements, dates and property.

Green indicates that the requested rooms or space are available.

Red indicates that the requested rooms or space are not available.

Yellow indicates that the requested space is available but one of the following situations may cause a conflict:

The available space is currently booked on a non-deduct event.
The requested number of rooms includes a Combination space.
Note: If Catering Demand Days have been configured for the selected date range, and the application parameter Rates > Display Cat Demand Days As Color is active (Y), a box with the demand day color will be displayed next to the date along with a legend at the bottom of the screen.

If the Rates > Display Cat Demand Days As Color application parameter is not active (N), only the Day Type Code will display next to the date.

Cost RN. (Available when the ORMS license is active and the Analyze button has been selected). The calculated total cost per Room Night for the block, for the selected time period. If the Incl. Off. check box is selected, the configured offsets will be used to calculate the cost per Room Night.

Inquiry Block Code. (Available when the ORMS license is active and the Analyze button has been selected). The system-assigned block code for this specific inquiry and time period, located beneath the grid.
Availability Grid

Note: If this inquiry applies to more than one property, multiple properties will be shown in the Property grid. Place an X next to (or highlight) one of the properties to see the availability display for that specific property.

Date. Date within the date range for the period highlighted on the left.

Minimum Occ %. The property's minimum occupancy percentage for that date.

Maximum Occ %. The property's maximum occupancy percentage for that date.

Current House Availability. The property's number of rooms available for that date.

Current Allowance Availability. The property's number of rooms available to sell within the Sales Allowance for that date. (Available when the highlighted property has the Blocks > Sales Allowance application function set to Y.)

Rooms Required. The total number of rooms required for that date as defined by the Inquiry.

Net House Availability. A calculated field determined by subtracting the rooms required from the House Availability field. This shows the availability if this group proceeds.

Net Allowance Availability. A calculated field determined by subtracting the rooms required from the Allowance Availability field. This shows the allowance availability if this group proceeds. (Available when the highlighted property has the Blocks > Sales Allowance application function set to Y.)

ORMS Quote Rooms Avail. (Available when the ORMS license is active and the Analyze button has been selected). Displays the actual rooms available at the property to accommodate this inquiry.

ORMS Quote Cost Per RN. (Available when the ORMS license is active and the Analyze button has been selected). The RMS Group Quotation Cost per Room Night column displays the cost per Room Night for each date of the time period. If the Incl. Off. check box has been selected, the cost includes the offsets calculations.

Total Cost RN. (Available when the ORMS license is active and the Analyze button has been selected). The calculated total cost per Room Night for the block, for the selected time period. If the Incl. Off. check box has been selected, the total cost includes the offsets calculations.
Buttons

Inquiry. This button takes the user back to the Inquiry Process screen and the defined search criteria. Changes can be made from here and the search reprocessed.

GRC. Takes the user to the Group Rooms Control screen with the highlighted property and start date defaulted.

Detailed Availability. Displays the Detailed Availability screen (if you have OPERA PMS) with the highlighted property and start date defaulted.

Rates. Displays the Rate Availability screen. For a screen description and workflow procedures, see Rate Availability Screen. The number of rooms, highlighted date range and property will be passed. If properties have been marked for selection in the Result screen, only those properties will be passed or if no properties are selected, then all of the properties from the Result screen will be passed to Rate Availability.

Diary. Displays the Function Diary with the highlighted property and start date defaulted. This button is visible when the highlighted property has S&C active or the Diary function.

Cat. Rates. (Negotiated Catering Packages Rate) Available when the Application function Profiles > Negotiated Catering Packages is active for the selected property,

Selected Company or Agent Account has a Negotiated Catering Package attached,
Logged in user has the permission Profiles > NEGOTIATED RATES FOR PROFILES.
When the Cat. Rates button is selected, the Negotiated Catering Packages screen displays the negotiated catering packages for all of the selected profiles. Here you can view the list of packages, select a package and modify or copy it, or set up pricing for a new catering package. See Negotiated Catering Packages screen for more information.

Bus. Block. Selecting this button will take you to the Quick Business Block screen if the application function Blocks > Quick Business Blocks is set to Y. If this application function is inactive, the block will be created using the regular Business Block screen provided that the application function Blocks > Business Block is set to Y.

The Quick Business Block or Business Block screens will open with the highlighted date range and property defaulted.
The Catering and Event Statuses will default based on the value in the application setting Blocks > Default Block Catering Status. If there is no value in that application setting, the Catering Status and Event Statuses will default based on the value in the application setting Blocks > Default New Block Status. If there is no value in either application setting, then there will be no default Catering Status.
Clear. Display a blank Inquiry Process screen so you can start a new inquiry.

Analyze. (Available when an ORMS license is active). When a row is highlighted in the Periods Available grid and the Analyze button is selected, group analysis is done in the backend. The ORMS Cost RN field is populated in the Periods Available grid and the ORMS Quote Rooms Avail. and Cost Per RN fields are populated in the Availability Grid. When the Analyze button is selected, the Incl. Off. (Include Offsets) check box also becomes enabled where you can choose to include configured offsets in the calculations. (See the Note about ORMS in the Room s Type LOV description as to how analysis is done with different room types.)

View Quote. (Available when ORMS license is active). Once an available period had been analyzed, the RMS Group Quotation screen can be viewed by selecting the View Quote button. The RMS Group Quotation screen provides further detailed information.

Close. Closes the Inquiry and Inquiry Result Screens and returns back to the Main Menu.
Result Screen without ORMS License

Result Screen with ORMS License Active

When this screen is first accessed from the Inquiry Search screen, the Incl. Off. (Include Offsets) check box is disabled. When the Analyze button is selected, the Incl. Off. check box is enabled and you can select it (include offsets) or deselect it (do not include offsets) depending on whether you want the configured offsets included or not in the Cost RN, Cost Per RN, and Total Cost RN values.

Converting an Inquiry into a Business Block

Once you have found the available dates on your inquiry Results Screen you have the option to convert this result in a business block.

At the Inquiry Results Screen, select the Bus. Block button and you will be taken into the business block creation process with some information passed from the Results Screen. If there is a value in the application setting Blocks > Default Block Catering Status, that value will be the default value for the Catering Status and Event Status. If there is no value in that application setting, then the Catering Status and Event Statuses will default based on the value in the application setting Blocks > Default New Block Status. If there is no value in either application setting, there will be no default Catering Status. If the business block is saved with no Catering Status, the user will not be prompted to copy the Event grid from Inquiry (and an Event will not be created).
If you select the Rates button, double clicking on a rate in that screen will take you into the booking process with the selected rate code passed to the Business Block screen.
Complete any fields that are mandatory and save this screen.
If events were entered in the Inquiry Process screen, you are prompted to decide if the events grid from the inquiry should be copied. Answering Yes to this prompt will create the events and attach them to the Business Block.
If an inquiry grid was entered in the Inquiry Process screen, you are prompted to decide if the inquiry grid should be copied. Answering Yes to this prompt will create a room grid attached to the business block.

Creating Leads from an Inquiry

In SFA it is possible to create leads from the Inquiry screen. When properties are selected on either of the two inquiry screens (Inquiry Search or Inquiry Main) and the Lead button is clicked the system will prompt to create leads for the selected properties once the lead master is saved. Once the Leads button is selected, and either a room grid or an agenda record has been added to the Inquiry, you are prompted with the message "Would you like to copy the Room Grid (or Agenda) from the Inquiry?". Answer Yes to insert the appropriate information into the Lead Master or No to create the Lead Master without any room grid or agenda records. Once the Lead Master has been saved you are once again prompted to create Leads ("Would you like to create Leads?" Yes/No). Answer Yes to generate Leads for the selected properties, or No to leave the Lead master as is.

When accessing the buttons GRC, Diary or Detl. Avail from the Inquiry Process screen, the property that the cursor is on will be defaulted to the appropriate screen. The Diary button will only show when the cursor is on a property that has either Catering > Function Diary or Blocks > Diary application functions active.

The Sales Allowance details on the availability grid will only show when the cursor is on a property that has the application function Blocks > Sales Allowance active.

See Also

Quick Business Block screen
Quick Profile Search
About Quick Business Blocks
Detailed Availability
Rate Availability Screen from Inquiry Process
RMS Group Quotation Screen
