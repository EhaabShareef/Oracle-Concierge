# Reservation Defaults for OXI

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Defaults for OXI.md
**Generated**: 2025-10-09T10:55:25.733Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Defaults for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/defaults_res_for_oxi.htm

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
Reservation Defaults for OXI

The first default page is the reservation default page. The items shown in bold are mandatory and need to be specified. The OPERA values can be chosen by selecting the  button seen alongside the text entry field. A list of configured and valid OPERA values for this item displays. The external system values have to be inserted in a free-format style, but need to be valid for the external system to accept the record. Be aware of case sensitivity.

Example: Setup for a reservation default page.

Note:  When setting the default rate code, you will notice that the Rate Category with the start and end dates of this rate code will automatically show as well. Also, the external system defaults can be set in case no conversion occurs on external system level
Recommended Default Settings

Room Type. Select a room type that is readily available with high inventory

Rate Code. Select a rate code that has all of the configured room types for the property.  Since rates can be subject to restrictions that either close the rate and or room types depending on hotel occupancy, we strongly suggest making a ‘OXI Default’ rate code and insert this value.

Setup of the Default Rate:

ï¿½ This rate code is to be setup with all viable room types and a single rate detail, at $0.00, that will have all room types linked to it. If proper revenue/ADR is a factor set a rate amount instead.

ï¿½ This rate code should not be subject to restrictions as other rates are. This will decrease the amount of reservations that are rejected by OPERA.

Points to consider:

ï¿½ If certain CRS booked reservations are allowed into rates that are flagged restricted or out of inventory on the hotel side, this default will be used to allow that booking in. Warnings in OXI will alert hotel users that the reservation was inserted, the rate was not available and the default was taken instead. Thus allowing the hotel to adjust the booking accordingly.

ï¿½ This default will maximize the hotel’s efficiency regarding having all bookings in the hotel system. Limiting the scenario of missing reservations, due to closeouts that OXI cannot bypass.

ï¿½ This default will lessen the hotel’s need to monitor OXI interface on a rigorous schedule.

ï¿½ To make it easier to see these types of defaults being used within the OPERA PMS, we suggest the use of  OXI parameter WARNING AS TRACES = Y.

This setting is highly recommended. Although OXI offers a warnings report, if system users do not have permission to be in the OXI to run the report then this is an alternate solution. Excellent choice for the smaller hotel with fewer resources in the evenings when Reservations Department may have gone for the day.
OXI will enter only mandatory warnings generated into Traces. A Trace ‘lamp’ will be lit on the reservation when viewed.
This parameter also requires that the Others default field ‘Trace Warning’ is set to a monitoring department; either Front Office or Reservations.
ï¿½ OPERA also offers a ‘Trace Report’. Which will allow a full overview of all reservations where Traces have been created.

Currency. OPERA property currency code that should be used as default for a reservation in case no currency code is sent or the code cannot be converted.

Market Code. Select the standard market code that should be used in case conversion is not possible, or if the associated block code/rate code for the reservation do not contain a market code. This is in direct relation to the OXI_RESERVATIONS parameter EXT SYS MARKET/SOURCE CONTROL.

Source Code. Select the standard source code that should be used in case conversion is not possible, or if the associated block code/rate code for the reservation do not contain a source code. This is in direct relation to the OXI_RESERVATIONS parameter EXT SYS MARKET/SOURCE CONTROL.

Reservation Type. The reservation type in OPERA determines whether the booking is deductible from inventory or not. Select your default according to your needs and we highly recommend maintaining proper conversion for this data element as well.

Payment Method. This is the default payment method used by OXI for a reservation in case no payment method is sent or conversion fails. We highly recommend to select this default carefully and to maintain proper conversion for this data element as well.

Discount Reason. Select a default discount reason that OXI will apply in case the external system rate overwrites the OPERA rate code amount and a discount amount is entered into the reservation in OPERA. This is only needed if the OPERA function FIXED RATES is NOT used.

Select other defaults according to your needs.
The external system defaults can be set in case no conversion occurs on external system level.
Conf. Letter Name. The default letter name to be used in the Confirmation field on the PMS reservation screen.  For hotels that do not want to use this functionality the field would be left blank.
Buttons

Validate. User is able to check default settings against OPERA PMS parameters that may require certain fields to be populated. Once all entered and Save is selected message prompts will alert user to any fields that are missing default settings or if some are set with defaults that are not needed. (See the topic Default Relationships for full description of functionality.)

See Also

Default Relationships
