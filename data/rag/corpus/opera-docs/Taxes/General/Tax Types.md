# Tax Types

**Topic**: Taxes
**Category**: General
**Source**: Taxes\General\Tax Types.md
**Generated**: 2025-10-09T10:55:27.936Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Taxes

---

## Documentation Content

# Tax Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/tax_types_2.htm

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
Tax Types

When the Cashiering>Tax Types application function is set to Y, OPERA displays the Configuration>Cashiering>Tax Types menu option. Properties that want the ability to calculate taxes on transaction codes based on either the guest’s profile tax type status or the reservation tax type status can use the Tax Types feature to control whether or not a generate is applied to a posting, and if it is, how it is to be calculated. (When the Cashiering>Tax Types application function is set to Y, the Cashiering>Tax Type Calculation application setting is available. This setting can be set to Reservation or to Profile, depending on whether the tax type will be associated with a guest's reservation or to the profile attached to the reservation.) The feature can also determine the effective dates for application of particular generates. Tax types are user-definable, and the number of types allowed is unlimited. You can set up tax types so that specific taxes can be assigned to specific prices, or global taxes to all prices.

When Tax Types are activated the following menus, screens, and fields are affected:

Configuration>Cashiering>Codes>Groups, Subgroups, Tran. Codes>Generates>Tax Types option button
Configuration>Cashiering>Tax Types
Reservations>More Fields>Tax Type
Profile Screen>Stats & Info>Tax TypeSearch Criteria

Property. Available when the OPP_MHOT PMS Multi-property add-on license code is active.  Select the property to manage tax types.
Search Results Grid

X. An X in this column indicates that the record has been selected for the Copy operation. Available when the OPP_MHOT PMS Multi-property add-on license code is active.

Tax Type. Tax type code.

Description. Tax type description.

Coll. Agnt. An X in this column indicates that the tax type has been designated for collecting agent taxes. (Available in Latin American country mode. The Cashiering>Collecting Agent Taxes application function must be set to Y.)
Adding or Editing a Tax Type

Select New to create a new tax type or highlight an existing tax type and select Edit.  The Tax Type - New or Edit screen appears.

Tax Type. If creating a new tax type, enter the tax type code.

Description.  Enter or modify the description for the tax type.

Collecting Agent.  Select this check box if this tax type is to be used for collecting agent taxes. (Available in Latin American country mode. The Cashiering>Collecting Agent Taxes application function must be set to Y.)
Copying Tax Types

To copy tax types to other properties, mark the tax types you want to copy with an X in the X column. Use the All button to select all tax types. (Use the None button to un-select all tax types.)  From the Properties list of values, select the properties to copy the tax types to.

See Also

Transaction Code Tax Types
Transaction Codes
Collecting Agent Taxes
