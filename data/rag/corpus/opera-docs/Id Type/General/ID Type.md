# ID Type

**Topic**: Id Type
**Category**: General
**Source**: Id Type\General\ID Type.md
**Generated**: 2025-10-09T10:55:20.526Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Id Type

---

## Documentation Content

# ID Type

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/idtype_commonmasters_2.htm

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
ID Type

The ID Type field can be screen painted onto the Profile screen More Fields tab in order to display a list of acceptable identification media. Examples include passport, driver license, military ID, etc. Staff can then make a selection from this standard list when verifying guest IDs.

To configure ID types, select Configuration > Profile > Geographical Data > Custom > ID Type. The ID Types screen displays the following information:

Code. Code for the ID type.

Description. Description of the ID type.

ID Type. Select an ID Type (Passport, Drivers License) to associate to the ID Code. By linking this ID Code with an ID Type, this will map this particular ID Code to the ID Document Scanning vendor's <getIDType> variable. This allows for the Scan button to be active and selected on the Profile screen without first having to select an ID Type form the ID Type field. For example, configuring the PASSPORT ID Code with the PASSPORT ID Type will automatically populate PASSPORT in the ID Type field when scanning a passport with the ID Document Scanning feature. See ID Document Scanning for details.

Note: If an existing ID type is being used by a profile, you will not be able to delete it and the "Delete" button will be inactive when the document type is highlighted in the display grid.

ID Role. Select an ID role to associate to the ID code. Passport, Driver License, Visa, ID or Unknown are the available roles for selection from the LOV. The Passport and Unknown role types cannot be edited once the configuration is saved.

Note: When editing the ID role of the ID type, OPERA will check if there are other ID types with the same role. If other ID types are found with the same role, users will be prompted with the choice to either not save changes or to update the current ID type with the selected ID role. The existing role for the other document types will be removed. For example, you are creating a new ID type "PASSPORT" with the role "Passport." Upon saving the new ID type, OPERA displays a message that an ID type "PASS" exists with the ID role of "Passport." You can proceed by either selecting "No" to not save the new ID type or "Yes" to save the new ID type. If you select "Yes" to save the new ID type "PASSPORT," the ID role "Passport" will be removed from the ID type "PASS."

Display Seq. Code display sequence number.
Adding and Editing ID Types

Select the New button from the ID Types screen to create a new ID type. To edit an existing ID type, highlight your choice and select the Edit button. The ID Types - New or ID Types - Edit screen appears.

Code. Enter a code that represents the ID type. This code cannot be changed when editing an ID type.

Description. Enter a description of the ID type.

Display Seq. Enter a number that will determine the position of the ID type code when it is displayed in lists of ID types. ID types that do not have a sequence number assigned are displayed in alphabetical order following those codes that have a sequence number.
