# Block Offset Types Configuration

**Topic**: Block
**Category**: Configuration
**Source**: Block\Configuration\Block Offset Types Configuration.md
**Generated**: 2025-10-09T10:55:15.110Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Block

---

## Documentation Content

# Block Offset Types Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Block_Offset_Types_Configuration_1.htm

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
Block Offset Types Configuration

The Block Offset Types screen allows you to edit and activate/deactivate pre-configured block offset room types for your business block. Block offset types are rooms having reduced rates from their associated rooms and rate codes. This includes Complimentary, Staff, Concessionary, and similar rooms with reduced rates. For more information, see Block Offset Types Functionality.

Access this screen by selecting Configuration>Reservations>Business Blocks>Block Offset Types.
Prerequisites

The Block Offset Types screen is available when the application function BLOCKS>BUSINESS BLOCK OFFSET TYPES is active.
The permission RESERVATIONS CONFIG - BUSINESS BLOCK OFFSET TYPES must be granted to access this screen.  Block Offset Types Screen

Four business block offset types are pre-configured. The code and description can be changed, but no additional offset types can be added. All pre-configured offsets (COMP, STAFF, CONC, and 04) are initially inserted as inactive. To use block offset types on business blocks, they must be activated by selecting the Edit button.

Selection Criteria

When the screen is first accessed, all four Offset Type Codes and Descriptions display.

Description. If you want one or several offset type displayed based on a keyword of the Code or Description, enter the keyword and select Search.
Grid

#. The number of the Block Offset Type on the grid for reference (either 1, 2 ,3, or 4).

Code. The name of the Block Offset Type. This can be edited.

Description. The long description of the Block Offset Type. This can be edited.

Seq. The sequence in lists throughout OPERA where the Block Offset Type will appear. The sequence order can be changed by highlighting the Block Offset Type and selecting the Move Up/Move Down buttons.

Active. An X indicates that the Block Offset Type is Active. This can be edited.
Editing Block Offset Types

This screen displays when the Edit button is selected. Edit the available fields, as necessary. Select OK to save your changes.

Grid #. (Cannot be edited.) The number of the Block Offset Type for reference (either 1, 2 ,3, or 4).

Short Desc. The name (Code) of the Block Offset Type. Enter a new name, if desired.

Description. The long description of the Block Offset Type. Enter a new description, if desired.

Active. Activate or deactivate the Block Offset Type, as desired. When selected, the Block Offset Type can be applied to a block. When inactive (not selected), the Block Offset Type displays in the Block Offset Selection screen (when the Offsets button is selected from the Business Block or Quick Business Block screen) but is highlighted in gray and cannot be applied to a block.

Note: It is not possible to deactivate a Block Offset Type that is in use on future blocks. You will receive a message stating that the offset is in use on a future block.

Display Seq. (Can only be changed on the main Block Offset Types screen.) The sequence in lists throughout OPERA where the Block Offset Type will appear.

See Also

Block Offset Types Functionality
Business Block Rooms Tab
Quick Business Block Rooms Tab
