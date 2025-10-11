# IFC Unit Charge Tab

**Topic**: Ifc
**Category**: UI Reference
**Source**: Ifc\UI Reference\IFC Unit Charge Tab.md
**Generated**: 2025-10-09T10:55:20.610Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc

---

## Documentation Content

# IFC Unit Charge Tab

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/understanding_the_unit_charge_tabbed_area.htm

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
IFC Unit Charge Tab

The Unit Charge tabbed area allows you to configure the unit prices for a PBX phone system. When a call is made, OPERA looks at all defined variables/parameters to try and identify the call and assign a unit charge. If OPERA is unable to identify the call based on the variables/parameters defined in the system, OPERA identifies the call as a House call and the default charge is used.

Note: The Unit Charge tab is used with private branch exchange (PBX) and call accounting system (CAS) interfaces.
The Grid

Tariff. Allows you to charge a different monetary value amount for each line type. For example, tariff 1 may be for line 1 and tariff 2 may be used for a house line. The tariff is set up on the Call Accounting tab.

Note: This column only appears when the IFC_CAS add-on license is active.

Trunk ID. The trunk ID number. A trunk is a series of lines from the hotel.

Line Type. The type of line. The options are:

R1 (Line 1)
R2 (Line 2)
B (Booth)
H (House)
VIP Code. The VIP level (code) of the guest.

Start Unit. The starting unit.

End Unit. The ending unit.

Charge/Unit. The default charge unit charge.
Creating New or Editing Existing Unit Charges

Select the New button to define new unit charges, or the Edit button to edit existing unit charges. Depending on your selection, the Unit Charge Setup or Unit Charge Setup - New screen appears.

Note: When editing existing unit charges, charges with an identical trunk ID/line type/VIP code/tariff combinations are grouped together.

Trunk ID. Enter the trunk ID. A trunk can be defined as a set of phone line going out of or coming into the hotel. A single property can have several trunks. For example, one trunk could be strictly used for local calls and another trunk could be strictly used for international calls.

Line Type. Select the line type. The options are:

R1 (Line 1)
R2 (Line 2)
B (Booth)
H (House)
VIP code. Select the VIP code.

Default Charge. Enter the default charge. When a call is made, OPERA looks at all defined variables/parameters to try and identify the call and assign a unit charge. If OPERA is unable to identify the call based on the variables/parameters defined in the system, OPERA identifies the call as a House call and the value entered in this field is used as the default charge.

Tariff. Enter the tariff number. The tariff number allows you to charge a different monetary value for each line type. For example, tariff 1 may be for line 1 and tariff 2 may be for a house line.

Note: the Tariff field disappears when the IFC_CAS license is inactive.

To complete the creation of the unit charge, follow these steps:

Place you cursor in the End Unit column of the first row of the grid. By default, 1 appears in the Start Unit column and -1 appears in the End Unit column.
Place your cursor in the End Duration field and enter the end duration value. Entering a "-1" in the End Duration column indicates that this is a flat rate.
Note: A value of "-1" in the End Unit column indicates that the end unit value is infinite.

Repeat these steps for all required unit charges and select the OK button. The information appears in the Unit Charge tabbed area grid.
See Also

Configuring New Interfaces
IFC Web Configuration Screen
