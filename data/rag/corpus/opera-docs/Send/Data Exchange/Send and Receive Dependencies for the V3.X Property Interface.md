# Send and Receive Dependencies for the V3.X Property Interface

**Topic**: Send
**Category**: Data Exchange
**Source**: Send\Data Exchange\Send and Receive Dependencies for the V3.X Property Interface.md
**Generated**: 2025-10-09T10:55:27.144Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Send

---

## Documentation Content

# Send and Receive Dependencies for the V3.X Property Interface

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/send_and_receive_dependencies_for_the_v3x_property_interface.htm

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
Send and Receive Dependencies for the V3.X Property Interface

Certain business rules apply to the types of information that can be passed through the Interface in regards to restrictions and oversell policies. The following table depicts this list for both the FTCIS/FTCRS and the PMS. The Interface is only allowed to upload and download this information when using the lowest denominator.
ORS Restrictions Exist on the Following Levels

Restriction levels at ORS

Restriction levels at PMS

Supported by the INTERFACE

House

House (1)

(4)

Room class

Room type (2)

Room type (close and LOS only)

Room category

 

(4)

Rate class

 

(4)

Rate tier

 

(4)

Rate category

Rate category* (1)

(4)

Rate code

Rate code

Rate code

*Requires that the parameter rcat_avail to be activated in PMS.
Explanation of Business Rules for ORS

In the PMS you can assign restrictions on the rate category, rate code, room type and house level. At the ORS, the restriction will only be set at those corresponding levels. Any restrictions created in ORS and sent to the PMS that are not compatible will be failed in OXI_HUB interface with appropriate warnings to alert you regarding reason for failure.

PMS by default supports only the open/close room type restriction. If the parameter p_rtavail is activated it also supports LOS by room type.
ORS can handle multiple restrictions attached to a rate code. In the event of multiple restrictions the highest restriction will prevail that is sent from the PMS.
If you make restrictions at the ORS on any of these levels, the Interface sends a corresponding restriction message for any of the attached rate codes. Thus, in the PMS, that restriction is attached to all rate codes.
A user in ORS can set a date range for Opening previously Closed House, Rate code, Rate Category or by Room Type restrictions. Multiple messages by Rate Category or by Rate Code will be sent for the date range affected. PMS will be able to update the Availability grid accordingly.
See Also

Restrictions Supported by the V3 from ORS
Explanation_of_Business_Rules_for_Oversell
Business_Rules_for_Sending_and_Receiving_Profiles_between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Rates_Between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Package_Elements_Between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Blocks_between_V3_and_ORS
Business_Rules_for_Sending_and_Receiving_Reservations_between_V3_and_ORS
