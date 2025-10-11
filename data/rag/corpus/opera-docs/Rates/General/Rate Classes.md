# Rate Classes

**Topic**: Rates
**Category**: General
**Source**: Rates\General\Rate Classes.md
**Generated**: 2025-10-09T10:55:25.262Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# Rate Classes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_classes_2.htm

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
Rate Classes

OPERA provides the ability to define rate structures for individual properties or for multiple properties. Rate structure configuration is divided into rate class, rate category, property category (for multi-property) and rate code. From this hierarchy, multiple restrictions can be configured as well as used to define forecasted oversell limits.

To access the Rate Class screen, select Configuration > Rate Management > Rate Classifications > Rate Classes.
Search Criteria

Template. This field is visible when the OPP_MHOT OPERA Property Management Multi-Property Base (Cross Profiles/Configuration) license code is marked as Active. Rate classes, as well as numerous other configuration codes, can be created using the generic template form. You create your codes on a generic template and then have the option of copying the codes to a single, multiple, or all properties attached to the CRO location. This generic template simplifies the repetitiveness and time spent on initial property data entry.

Note: A generic template assists the agent in creating data, which can be applied to multiple properties, thus reducing the time for repetitive data entry. These generic templates are used for creating room types, rate codes, marketing and source codes for example.

Property. This function defaults to the Template list of <codes> to assist you in copying them to other properties. Select the Property option button, and then a property from the property list to create, modify, or delete <codes>only at that property. Select a property from the list of values.

Rate Class. Use the down arrow to select a specific rate class associated with either a property or a template.

Description. Enter a keyword or partial description to search by a Rate Class description field.
Search Results Grid

X. Select or de-select records displayed on the Rate Class grid.

Rate Class. Displays rate class codes (High, Stand, Other, Discounts).

Description. Displays rate class code descriptions (e.g., High rates, Standard rates, Miscellaneous rates, Discounted rates).

Begin Date. Enter the begin date for the rate class.

End Date. Enter the end date for the rate class.

Associated Rate Category. Displays the name or code for the rate category associated with the highlighted rate class.

Seq. Displays the order or numerical sequence in which to display the rate category.
Buttons

Repeat. The Repeat function will copy the selected rate classes' attributes so that they can be used as a template for another rate class within the same property. Copy is linked to the OPP MHOT license code.

Note: The Copy and Repeat functions duplicate the defined records to a single or multiple properties at one time, eliminating the need for repetitive typing when creating rate classes for similar periods.
Adding or Editing a Rate Class

To add a new rate class, select the New button. To edit an existing ate class, highlight your choice and select the Edit button. The Rate Class - New or Rate Class - Edit screen appears.

Rate Class. Enter the code for the rate class. When editing a rate class, this field cannot be edited. An apostrophe (') is prevented from being  used in the name of the rate class.

Description. Enter the description for the rate class. When the description is changed on a template and the rate class is copied to properties, the rate class description will be updated at the target properties if the rate class already exists at those properties.

Display Sequence. Enter the numerical sequence in which to display the rate class.

See Also

Generic Template System Configuration Form
About Rate Management Configuration
