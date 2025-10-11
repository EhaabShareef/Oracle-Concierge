# Configuration of the Passerby Location (Point of Sale) in OCIS

**Topic**: Configuration
**Category**: Configuration
**Source**: Configuration\Configuration\Configuration of the Passerby Location (Point of Sale) in OCIS.md
**Generated**: 2025-10-09T10:55:16.808Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Configuration

---

## Documentation Content

# Configuration of the Passerby Location (Point of Sale) in OCIS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/config_pos_in_ocis.htm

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
Configuration of the Passerby Location (Point of Sale) in OCIS

In OCIS, you can configure a POS Code that will be used in the OCIS Passerby Rec Upload web service. When this web service is called, it will receive the POS Code and post the passerby transaction into OCIS or PMS. The passerby transaction can originate from a non-PMS system, such as a POS (Point of Sale) system.

Note: This configuration can also be done in PMS if the POS transaction information is to be posted to PMS.

To set up the POS in OCIS

Go to Setup > System Configuration > Property > Property Details. The Property Selection screen opens.
Select the Property down arrow and choose your property from the LOV and select Search.
Select Edit. The Property Configuration – Edit screen opens.
Select the Features/Restaurants & POS tab.

In the screen above, the Panda Express POS location exists with a POS Code of “1428AD.”

Note: This POS Code, “1428AD,” will be passed in the <inLocation xsi:type="xsd:string">1428AD</inLocation> tag in the uploadGuestPasserbyRec1 Request message. Refer to the "OCIS Passerby Rec Upload Service Specification" document on the Oracle website for more information on this web service.

In the lower grid, under Restaurants & POS, select the New button to create a new POS or select Edit to make changes to an existing one.
Code. Enter a unique code for the POS.

Name. Enter a name associated with the POS.

Type. Enter the type of POS (e.g., Casual Dining, Fine Dining, etc).

Category. Select either Restaurant or Point of Sale for the category that suits the POS.

Begin Date. Select the calendar button and choose a begin date for when the POS will become active in the system.

End Date. Select the calendar button and choose an end date for when the POS will become inactive in the system.

OK. Select to save the POS.

This POS Code can be viewed in the following location in OCIS:

On the Passerby screen, select the Location down arrow and verify the POS exists in the Point of Sales LOV. The POS Code will be used in the uploadGuestPasserbyRec1 web service call. In the screen below, “1428AD” is the POS Code used for the Panda Express location.
See Also

Features/Restaurants Tab
