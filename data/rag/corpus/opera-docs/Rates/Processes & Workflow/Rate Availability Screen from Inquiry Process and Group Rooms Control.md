# Rate Availability Screen from Inquiry Process and Group Rooms Control

**Topic**: Rates
**Category**: Processes & Workflow
**Source**: Rates\Processes & Workflow\Rate Availability Screen from Inquiry Process and Group Rooms Control.md
**Generated**: 2025-10-09T10:55:25.340Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Availability Screen from Inquiry Process and Group Rooms Control

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Rate_Availability_Screen_from_Inquiry_Process_1.htm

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
Rate Availability Screen from Inquiry Process and Group Rooms Control

The Rate Availability screen described here is available from:

Inquiry Process functionality when Shift+F4 is selected, or
Group Rooms Control when Ctrl+F5 is selected:
In the following applications:
ORS when the OPR<version number>ORS license code is active.
Multi-property PMS when OPP_MHT2 OPERA Property Management Multi-Property Cross Reservation license code is active,
In Sales and Catering with the OPS MTH2 Multi-Property (Catering Cross Selling) active license and/or Sales Force Automation (SFA). Also, from within S&C and SFA, the Rate Availability screen can be accessed from the menu option Business Management > Inquiry.

Note: A similar Rate Availability screen is also available from within the ORS Sales Screen in ORS (OPR<version number>ORS active license code) and from within the PMS Cross-Selling Screen when the OPP_MHT2 OPERA Property Management Multi-Property Cross Reservation license code is active. In ORS, select Reservations > Sales Screen. In PMS, select the F7 Quick Key or the Reservations > Cross Selling menu option. See ORS Sales Screen (Cross-Selling Screen).
Prerequisites

Select the Display Set you would like to display as the default on the Rate Availability Screen. Access Application Settings > Selling Screen > Settings > Default Display Set. This application setting appears in: ORS, PMS, and SFA. If no display set is specified by this setting, NONE appears in the display set field and no filter is applied. See the description of Display Sets below.
Other settings are also available for how the Rate Availability Screen appears and are described below.Accessing the Rate Availability Screen
Inquiry Process Screen

When the Inquiry Process screen displays, select the desired criteria including the date range, number of rooms per day, and properties.
Select the Availability button. The Inquiry Results Screen appears.
From the Inquiry Results Screen, select the Rates button. The Rate Availability screen appears. Group Rooms Control Screen

When the Group Rooms Control screen displays, select the desired criteria including date range, number of rooms per day, and properties.
Select the Rates button. The Rate Availability screen appears.Rate Availability Screen Description

View the rates available for the default criteria (Dates, Display Set, Property, etc.) or change the filters to display different rates and availability.
From this screen you can immediately proceed with the reservation by double-clicking on the desired rate.

Search Options

By default, all grids are initially displayed using the availability search options specified on the Inquiry Screen and based on application settings. Each of the Rate Availability grids has its own availability search frame which can be used to control the options for each grid individually. This way, you can easily compare availability and rate amounts based on different search criteria for the same or different properties. The following search options are available.
Left Panel

Arrive. The arrival date highlighted in the Inquiry screen.

Tip: In this field, left-click and hold to see the day of the week displayed in a hint window. To leave the hint window open, right-click in this field and to close the window, left-click.

Nights. The number of room nights required as indicated in the Inquiry screen.

Depart. The departure date highlighted in the Inquiry screen.

Tip: In this field, left-click and hold to see the day of the week displayed in a hint window. To leave the hint window open, right-click in this field and to close the window, left-click.

Rooms. Indicates the number of rooms required. This will default from the Inquiry screen. If the number of nights has not been defined in the Inquiry process or if the number of nights is 0, 1 will be defaulted into the Rate Availability screen.

Adults. Indicates the number of persons per room. This will default to 1 when called from the Inquiry screen.

Check>>. After changing any of the availability search criteria, select this button to check availability using the new options.

Note: If a block has been defined and queried, the 1st grid in the Rate Availability Screen displays the block. The search options for the displayed block are disabled and cannot be changed, such as Arrival, Departure, Nights, Rooms, and Adults. The Change All and Check buttons are also disabled in the block grid. If users make changes to the 2nd or 3rd grid search criteria and select the Change All or Check buttons, the 1st block grid is not affected.

Change All. Apply the criteria specified for this grid to all grids and check availability.

Night/Total. Use these option buttons to display single- night or total-stay rate amounts in the grids.

Closed. Select this check box to display both open and closed rates. Un-check this check box to see only open rates.

All. You can enter room type and rate code as search criteria on the Define Search screen; if you do so, the Rate Availability grids are filtered for those room types and rate codes. Select this check box to ignore any room type and rate code search options selected on the Define Search screen and display all room types and rate codes.
Total Property Count

The Total Property Count value beneath the grids shows the total number of properties that can be displayed in the Rate Availability screen grids. Three property rate grids are displayed at one time.  If you selected more than three properties on the Properties screen, use the scroll buttons beneath the grids to scroll to the rate information for other properties. The default display order of the properties is the same as their sequence on the Properties screen.

>

Display rate information for the next property in the third grid.

>>

Display rate information for the next two properties in the second and third grids.

>>>

Display rate information for the next three properties in all three grids.

<

Display rate information for the previous property in the third grid.

<<

Display rate information for the previous two properties  in the second and third grids.

<<<

Display rate information for the previous three properties in all three grids.

The scroll buttons allow you to quickly scroll through all properties. Notice that they can also be used to display rate information for the same property in two or more grids. This permits you to select different Display Sets and/or to vary the availability search options (arrival/departure dates, number of nights, number of persons, number of rooms) and compare rates.

When you highlight a property grid, the Sell Messages area at the top of the Sales Screen displays the sell message for the associated chain and/or property, if sell messages have been configured.
Color Codes

Green. Available rates are displayed in green. If you want to make a reservation using one of these rates, double-click the rate to create the reservation or highlight the rate and select the Resv button.  If you choose a red rate code, an overbooking message appears.  See Reservations for details.

Red. Unavailable rates are displayed in red. These rates display, but are Access Excluded (Acc Ex). If you choose a red rate code, an overbooking message appears.

Yellow Background. Multi-rate rates are highlighted with a yellow background. This means that there is a rate change during the proposed stay and more than one rate applies.

Dark Green. If the room type has at least one matching feature such as a balcony, the room type displays in dark green (legend includes Pref. Upon selecting the highlighted room type, the system will display all matching preferences with the respected room type feature, visible in a yellow tooltip.

Orange. (Applicable when the Selling Screen > Parameter > SELL LIMITS BLOCKS IN DIFFERENT COLOR application parameter is set to Y.) When there are sell limit rooms available for a block, they will display in orange.
Grid Display

The three grids display rate codes for one to three different properties, depending upon the configuration and search results.
Display Sets

Display Sets. Display sets can be used to quickly display rate codes based on preset characteristics, such as whether the rate is day use, promotional, negotiated, meeting room, etc. The following pre-configured filters are provided; there may be others if they have been set up for the property (Configuration > Rate Management > Codes > Display Set). These display sets can also be set up as default display sets - see Prerequisites above.

You can switch between different Display Sets by selecting the Display Set LOV.
NONE. If neither Dayuse, Negotiated, or Promotions are entered as search criteria on the In, the display set specified by the Selling Screen > Default Display Set application setting is applied. If no display set is specified by this setting, NONE appears in the display set field and no filter is applied.
MEETING. Meeting Room Rates.
DAYUSE. Only day use rates. If the number of nights is set to 0 on the Define Search screen, DAYUSE is selected as the default display set.
NEGOTIATED. When selecting a profile from any of the Profile Search screens within PMS, ORS, or S&C/SFA with negotiated rates attached, the default display set is Negotiated. If the selected guest profile has a relationship with a company and certain application settings and configuration are set up, the company's negotiated rates will also display as options.
PROMOTIONS. If a promotion code is not associated with an inquiry, you are prompted to select a promotion code when you choose PROMOTIONS from the LOV. (See Promotions List for details.)
ASBWEEKLY. Available when the Rates > Apartment Style Billing application function is set to Y, select to display the Weekly Apartment Lease Rates.
ASBMONTHLY. Available when the Rates > Apartment Style Billing application function is set to Y, select to display the Monthly Apartment Lease Rates.
AWARDS. Available when the Membership > Functions > Award Redemption application function is set to Y, select to display the award redemption rates. These rates allow membership points to be redeemed for the reservation stay date. Award redemption rates can be combined with other rate codes to pay for the reservation. For example, an award redemption rate code could be used for one night of the stay while negotiated rates could be used for the other nights. Grid Results

Property. The property as selected on the Inquiry Results screen. Select the down arrow to choose another property to display rate availability. The Property list that appears includes the properties chosen on the Properties screen (and their Sell alternates) if properties were selected on the Properties screen.

Include Overbooking. Includes overbooked inventory in the availability results.

Physical Inventory. Displays the physical inventory.

Expand. When the application setting Global > Selling Screen > Functions > Enable Multiple Display Set and Property Expansion is set to Y, users can use the three grids to view additional rate code display sets for just one property, providing more information in which to compare rates. Depending upon the configuration and search results when this parameter is On, either all three grids will contain a different rate code display set for the same property, or users can select the Expand check box for one of the displayed properties and the three grids will reveal predefined display sets for that one property.

To enable the Multiple Display Set and Property Expansion feature as a default, set up the following application settings:
Global > Selling Screen > Functions > Enable Multiple Display Set and Property Expansion = On.
Property > Selling Screen > Settings > Default Display Grid Set Grid 1, 2, 3 (This is only available for selection if Enable Multiple Display Set and Property Expansion is enabled.) Select from the application setting LOV the desired default display set for the property. You can define up to three display sets. If a default display set is not defined at the Property level, the grid for the property shows the display set defined at the Global level (Global > Selling Screen > Settings > Default Display Set Grid). Also, when a property is in Expand mode and no default display set exists for that property, the grid will display NONE as the display set (i.e. in Grid 3).
Global > Selling Screen > Parameter > Default Show Alternate Properties = Off, or if this parameter is On and the property has no alternates defined in the Alternates Tab (Configuration > Property Details > Alternates Tab), the grids will expand for the one property selected in the Define Search screen.
When alternate properties have been set up and the application setting Global > Selling Screen > Parameter > Default Show Alternate Properties is enabled, the search results may return alternate properties besides the property selected in the Define Search screen. If an alternate property is displayed when this parameter is enabled, users can also select the Expand check box for the alternate property to view multiple predefined display sets.
Note: Prevailing Rates Display Sets defined for properties can also be set up and queried using the Multiple Display Set and Property Expansion feature for ORS. The preliminary setup requires:
ï¿½ Global > Selling Screen > Functions > Enable Multiple Display Set and Property Expansion = On.
ï¿½ Property-specific Prevailing Rates by LOS active (ORS > Property > Rates > Function > PREVAILING RATES BY LOS=Y)
ï¿½ Property-specific Prevailing Rate Code setting (ORS > Property > Rates > Setting > Prevailing Rate Code)
ï¿½ Display Sets Defined for Prevailing Rates (ORS > Property > Selling Screen > Default Display Set 1,2 and 3)

Note: When the Enable Rate Groups application parameter is set to Y and the Best Available Rate Type = Best BAR by Day functionality is active, each rate group is listed in a column. Each rate group's Best BAR rate is listed on the same line. The rate groups listed in the column are the rate groups that have been configured for the property and associated with the Best BAR rate codes. See Best BAR by Day Configuration for more information.

If the selected guest profile has a relationship with a company and certain application settings and configuration are set up, the company's negotiated rates also display. In ORS only, if the company's negotiated rate is selected here at the Rate Availability screen, the company profile will also be associated with the new reservation, along with the guest profile. This functionality only works with new reservations when the rate code is selected on the Rate Availability screen. See Note below for configuration and exceptions.

The currency in which the rate amounts for that rate code are quoted is shown next to the rate code. If the rate code includes a package, Pkg.  appears in the field next to the currency. Pkg. (Inv.) appears here if the package has associated inventory items.  The Room/Rate Description area provides a description of the package, and the Rate Information area shows the package charges.

Note: The configuration for displaying company negotiated rates when a guest profile is related to a company (in PMS and ORS) and for associating the company profile to the reservation if the company's negotiated rate is selected (available in ORS only), are:
1. Enable the application setting of Profiles > Parameter > Relationships Rate Inherit.
2. Available in ORS only, enable the application setting of Selling Screen > Function > Attach Company When Negotiated Selected. This setting only displays after the application setting  Profiles > Parameter > Relationships Rate Inherit is activated. The Attach Company When Negotiated Selected application setting will attach the company profile to the reservation if a company negotiate rate is selected.
3. Ensure that the Inherit Rates functionality is activated between Company Master and Company Sub at Configuration > Profile > Relationships > Inherit Rate check box. Select the Inherit Rate check box on the Sub (right) side. See Relationship Types for more information.
4. Activate the Inherit Rates functionality between Company and Individual (or Employee) at Configuration > Profile > Relationships > Inherit Rate check box. Select the Inherit Rate check box on the Individual or Employee (right) side. See Relationship Types for more information.
5. On the individual guest profile, associate the company to the profile by accessing the individual profile and selecting Options > Relationship > New > Company > Relationship Types: either from Individual to Company or Employee to Employer > select Company Profile.

The described functionality only works when creating a new reservation and selecting the rate code from the Availability Search screen. Changes made to the existing rate code or profile at the Reservation screen will not attach, or detach, the company profile. If necessary, you will have to manually detach the existing company profile if another rate not associated with the company is selected.

Room Types. Each column is labeled for a specific room type. If all room types cannot be displayed at once, use the <, <<, >, and >> buttons to scroll the list. Each rate code/room type cell displays the room rate for that combination. A rate of SR indicates that the rate is suppressed (that is, the rate amount cannot be shared with the guest). If you want to view more details about the room type,  double-click the room type code. The Room Type screen appears. See Room Type Screen for more information.
Buttons

Rate Info. Use this option to display the rate summary for the selected rate.

Bus. Block. Use this option to begin the booking process for the selected rate. The booking screen will open with the selected rate, dates, and profile defaulted.

Note: Double clicking on a grid cell will open Business Block screen with the Property, Rate Code and Dates defaulted and Profile links; provided they were entered when the Inquiry was created.

See Also

Inquiry (Shift+F4)
Group Rooms Control (Ctrl+F5)
ORS Sales Screen (Cross Selling Screen)
