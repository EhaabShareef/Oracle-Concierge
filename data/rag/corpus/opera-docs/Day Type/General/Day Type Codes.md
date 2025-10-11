# Day Type Codes

**Topic**: Day Type
**Category**: General
**Source**: Day Type\General\Day Type Codes.md
**Generated**: 2025-10-09T10:55:17.788Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Day Type

---

## Documentation Content

# Day Type Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/day_type_codes_1.htm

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
Day Type Codes

Select Configuration > Rate Management > Property Calendar > Day Type Codes to display the Day Type Codes screen.

Note: DAY TYPES do not apply to blocks. Blocks are negotiated rates, and therefore, when a block is created, the rate is picked up from the rate code configuration. When reservations are made against the block, the reservation will pickup the rate on the block. Day Type conditions only apply to individual reservations.
Template Screen

Property Screen

The Day Types feature is available when the RATES > DAY TYPES application function is set to Y.

Certain day types can be configured that allow rates to be either increased or decreased on these days depending on forecasted occupancy. Rates are temporarily increased for that day type by a percentage or additional amount. This day type can be reused for multiple dates. These codes display on the Control Panel availability screen and the Property Calendar together with the event codes, giving your reservation agents the ability to view upcoming and current rate factors. For example, CW = City Convention Day Type, increase all rates by 10%. Only rate codes that have been configured with the Day Type check box option will be affected.

When the OPP_MHOT Multi Property PMS add-on license is active, you can set up day type codes using the Template option button option, then copy the day type codes to the properties. (See Copying Day Type Codes to Other Properties, below.) To see the day type codes for a specific property, select the Property option button. The select the property from the Property field drop down list. The current login property is the default.
How Day Type Codes Impact the Function Diary (Shift + F9)

The following logic applies to Day Type and Event Codes and how they impact the display of the Function Diary:

If a Day Type is configured, the date will be highlighted in the color assigned to that Day Type and date. See Property Calendar for details on configuring a day type for a particular date or dates.
If an Event Code is configured, the date will be highlighted in green (indicating an Event Code exists) with a mouse-over hover display on the date that displays the description of the Event Code configured for that date.
If both a Day Type and Event Code are configured, the date will be highlighted in the color configured of that Day Type configured for that date and placing your pointer on the date will display a rollover with the description of the Event Code configured for that date. Sequencing Rate Codes for Day Type Codes

When the Property option button is selected, select the Sequence button to display the rate codes and the sequence order that they are configured for the Day Type Code. The display sequence order for the rate codes can be configured differently for each Day Type Code. See Day Type Code Rate Code Sequence for details.
Adding and Editing Day Type Codes

To add a new day type, select the New button. To edit an existing day type, highlight your choice and select the Edit button. The Day Type Codes - New or Edit screen appears.

Note: The RATE MANAGEMENT CONFIGURATION > CALENDAR permission controls access to the Property Calendar configuration options including setup of Day Type and Event codes and copying these codes from the template to a property.

Day Type Code. An abbreviation to be used to represent the day type (CORP, DISC, NODISC, 10%D).

Description. The day type code description (Corporate Day Type, Discount, No Discounts, Ten percent discount).

Multiplier. Multiplication factor for rate codes exercised on the associated day type. The number that is entered in the multiplier field will be multiplied to the rate detail amounts for those rate codes that have the Day Type check box marked on the Rate Header tab. If the rate detail amount for the rate code was $100, and this rate code was attached to this day type, the rate amount that would display for the rate code would be $200 if the multiplier field was defined as 2. ($100 multiplied by 2 = $200). The same would happen for each rate code that had been attached to the day type.

Adder. Addition amount for rate codes exercised on the associated day type. The number that is entered in this field will be added to the rate detail amounts for those rate code that have the Day Type check box marked on the Rate Header tab.

A day type multiplier and adder can be applied to a rate amount as well as a Multiplication and Addition factor associated with the rate code's rate header.
Example
If both the Addition and Multiplication fields have been entered for a rate code, the system will first take the Multiplication into consideration and then add the Addition value. For example, assume the Multiplication field is defined as 2 and the Addition field is defined as 10, and the rate detail amount for the rate code is 100. The amount that will display within the rate query for this rate code would be 210:

100 * 2 = 200

Rate header Multiplication applied

200 + 10 = 210

Rate Header Addition applied

When the Rates > Day Type application function is set to Y, Multiplication and Addition factors can also be applied to rate amounts as determined by the day type of the guest's arrival date. In this case, the rate detail amount will first be factored for the day type multiplication and/or addition, and the resulting amount will then be factored for the rate header multiplication and/or addition.
For example, assume that on the rate header the Multiplication field is defined as 2 and the Addition field is defined as 15. The day type Multiplication is 4 and the day type Addition is 37. The rate detail amount for the rate code is 100. The amount that will display within the rate query for this rate code would be 889:

100 * 4 = 400

Day type Multiplication applied

400 + 37 = 437

Day type Addition applied

437 * 2 = 874

Rate header Multiplication applied

874 + 15 = 889

Rate header Addition applied

Display Color. The color that identifies a specific day type on the Property Calendar. A small colored square box appears within the Property Calendar giving the day type applied for the particular date. The Legend button also lists the colors for each of the day types configured from within the Property Calendar.

Display Seq. Number entered here determines display order for the item in lists. Items having no sequence number appear following sequence numbered items in alphabetical order.
Copying Day Type Codes to Other Properties

When the OPP_MHOT Multi-Property PMS add-on license is active, you can copy day type codes to other properties. To do so, mark an X in the X column of the day Type Codes screen and select the Copy button (available only when the Template option button is selected). You are prompted to select the properties to copy the selected day type codes to.
