# UNIQUE BLOCK CODE Application Setting

**Topic**: Unique Block
**Category**: Application Settings
**Source**: Unique Block\Application Settings\UNIQUE BLOCK CODE Application Setting.md
**Generated**: 2025-10-09T10:55:28.441Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Unique Block

---

## Documentation Content

# UNIQUE BLOCK CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/unique_blockcode_param.htm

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
UNIQUE BLOCK CODE Application Setting

Group.  BLOCKS

Type.  Parameter

Application.  PMS

                     S&C

                     ORS (Global)

Description.  Block Code to be Unique

Property Determination. This parameter controls whether or not each business block must have a unique block code. If the setting is set to "N", the same block code can be used for several business blocks. In the user interface, this will change certain features such as selecting a block code on a reservation, as the user will in the case of duplicate codes need to select the block they want to use based on and assuming that a different block name has been entered. Internally, OPERA stores the block ID so it know exactly which block the reservation is associated to for the purposes of availability, statistics, etc.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Blocks>Business Blocks

 

Reservations>Blocks>Quick Business Block

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

This parameter is global, thus affecting all properties within the schema, not just the property that the setting is defined in.
