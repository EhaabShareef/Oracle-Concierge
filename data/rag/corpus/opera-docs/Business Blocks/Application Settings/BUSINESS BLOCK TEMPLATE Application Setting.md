# BUSINESS BLOCK TEMPLATE Application Setting

**Topic**: Business Blocks
**Category**: Application Settings
**Source**: Business Blocks\Application Settings\BUSINESS BLOCK TEMPLATE Application Setting.md
**Generated**: 2025-10-09T10:55:15.285Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Business Blocks

---

## Documentation Content

# BUSINESS BLOCK TEMPLATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/business_block_template_param.htm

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
BUSINESS BLOCK TEMPLATE Application Setting

Group.  BLOCKS

Type.  Setting

Application.  PMS

                     S&C

                     ORS (Global)

Description.  Block Code Format to be used when a New Block is Created

Property Determination. Allows the user to configure the naming convention used in automatically generating block codes for new business blocks.  MON can be used as a code to insert the first three letters of the current month. Many properties have specific block template requirements due to a Sales and Catering interface or a Central Reservations interface.

Activation / Inactivation Rules. 

<none>

Available Values.

<none>

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Blocks>Business Block

 

Reservations>Blocks>Quick Business Block

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

If the parameter UNIQUE BLOCKCODE is set to Y and the property has defined a block code template in the application setting BUSINESS BLOCK TEMPLATE – when OPERA automatically creates the block code, then if a duplicate block code would be entered, OPERA would append the code with ‘_001’  to make it unique.

If the parameter UNIQUE BLOCKCODE is set to Y and the property has NOT defined a block code template in the application setting BUSINESS BLOCK TEMPLATE – when the User attempts to create a Block Code that has already been used, then OPERA will just prompt a warning message and the user must create a new block code.

If the parameter UNIQUE BLOCKCODE is set to N and the property has defined a block code template in the application setting BUSINESS BLOCK TEMPLATE – when OPERA automatically creates the block code then the exact same block code could be assigned – ‘_001’ would be created on the end of the block code.

If the parameter UNIQUE BLOCKCODE is set to N and the property has NOT defined a block code template in the application setting BUSINESS BLOCK TEMPLATE – when the User creates the Block Code there is not verification or check on what is entered.
