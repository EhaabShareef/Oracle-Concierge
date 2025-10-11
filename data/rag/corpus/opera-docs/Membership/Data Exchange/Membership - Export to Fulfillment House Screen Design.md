# Membership - Export to Fulfillment House Screen Design

**Topic**: Membership
**Category**: Data Exchange
**Source**: Membership\Data Exchange\Membership - Export to Fulfillment House Screen Design.md
**Generated**: 2025-10-09T10:55:21.750Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership - Export to Fulfillment House Screen Design

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_-_export_to_fulfillment_house_screen_design.htm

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
Membership - Export to Fulfillment House Screen Design

The Award Design screen provides fields that can be added or modified for the design of the Export for Fulfillment House screen. This screen is available when the OPI<version number>OCIS license code is active. The Export for Fulfillment House screen is used for issuing awards or exporting award information. Users with permission (Setup Config>SCREEN DESIGN - Screen Painter) can access the Award Design screen. This screen is accessed through Configuration>Profile>Memberships>Award Screen Design. The Dynamic Fields Configuration screen appears.

When the Blocks>GROUP ROOMING LIST EXTEND application parameter is set to Y, you can access the Dynamic Fields Configuration screen from Setup>System Configuration>Reservations>Business Blocks>Rooming List Screen Design. When accessed from Business Blocks, this screen can be used to configure UDF display sets for properties. These display sets are available as values in the Blocks>GROUP ROOMING LIST DISPLAYSET application setting for the property. The display sets that are configured for the property will be available on the Group Rooming List for the property.
Screen Description

This screen provides the user with the ability to define new fields reading from left to right on the bottom portion of the Export for Fulfillment House screen.  Also, the user can:

Create an Export screen design and name it with a unique name/code, in a Display Set.
When configuring an award code with the type of Other, the Display Set LOV displays on the Membership Awards - Add or Edit screen (Profile>Memberships>Types>New or Edit>Awards>New or Edit) where the user can select the screen design name/code for export and associate it with the Other award code. Each Other award can have its own unique Export screen.
When issuing an award type of Other (Profile>Options>Memberships>Award List>either Issue button or Export Info button, the associated export screen design (Display Set) based on the selected Other award code will appear.  

Display Set

If you want to edit or add fields to an existing Display Set, select the Display Set from the LOV. The display set fields will display in the grid. (You can create a new Display Set by selecting the New button. See Creating a New Display Set.)
Grid

X. X indicates the field will be visible on the Export for Fulfillment House screen. Blank indicates it will not be visible. This can be selected and deselected in the X column or by selecting the Visible check box on the Edit Field screen.

Field Name. Identifier of the field, hard-coded.

Data Type. The type of data that will be allowed to be entered, either CHAR (alpha- numeric characters), DATE (calendar), or NUMBER (numeric digits only).

Prompt. The label of the field that will appear in Fulfillment screen. This can be created by selecting the Edit button.

Initial Value. The initial information (if any, such as instructions or examples) in the field that can be overwritten with new information by the user.

Case. Defines if the text is required to be upper or lowercase.

Seq. The placement of the field on the lower-portion of the screen, from left to right.
Buttons

Move Up/Move Down. Highlight a field and select the Move Up or Move Down button to position the field on the screen. The field's sequence number automatically changes.

New. Select the New button to create a new display set. The New Display Set screen appears.

Edit. Select the Edit button to change the individual user-defined fields. The Edit Fields screen appears.

Delete. To delete a field from the
Creating a New Display Set

Enter the name/code of the new Display Set and select the OK button. The new set will appear and you can edit the fields as necessary.

Editing Fields

Field Name. Identifier of the field, hard-coded and read-only.

Data Type. The type of data that can be entered for this field, either CHAR (alpha-numeric characters), DATE (calendar), or NUMBER (numeric digits only). This field is read-only.

Prompt Text. Enter the label for this field.

Case Restriction. Enter whether you want character restrictions on this field: None, Lowercase, or Uppercase.

Initial Value. Enter the initial data for this field, if desired.

Display Sequence. Enter the sequence order you want this field to display, from left to right.

Visible. Selecting this check box makes the field visible on the screen. To make it invisible, unselect the check box.
Button

OK. Select this button to save your changes.

See Also

Export to Fulfillment House
Member Awards Based on Other
Membership Awards Configuration
