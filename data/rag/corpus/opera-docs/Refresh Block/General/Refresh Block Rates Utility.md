# Refresh Block Rates Utility

**Topic**: Refresh Block
**Category**: General
**Source**: Refresh Block\General\Refresh Block Rates Utility.md
**Generated**: 2025-10-09T10:55:25.449Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Refresh Block

---

## Documentation Content

# Refresh Block Rates Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/refresh_block_rates_utility.htm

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
Refresh Block Rates Utility

Select Utilities>Utilities>Refresh Block Rates to access the Refresh Block Rates utility.

This utility enables batch updates for allotment detail rate amounts associated with the specified rate codes attached to blocks having arrival dates that fall within the specified date range. If the rate amounts have changed in Rate Code Setup (configuration) since the block was created and the Rate Guaranteed check box is not selected for the block, then the rate amounts on the block are updated to the configured rate amounts by this utility.

The Rate Guaranteed check box on the Business Block and Quick Business Block screens' Rooms tab, if selected for the block, exempts the block from refreshes implemented by this utility. (Such blocks are also exempt from refreshes implemented by the Options menu Rate Refresh button.)

Note: Actions such as changing the rate code on the block, changing the block dates, or changing the profile attachments on the block will still refresh the rate amounts on the grid, even if the Rate Guaranteed check box is selected.

This utility includes block revenue offset calculations when the Blocks>BUSINESS BLOCK OFFSETS function is set to Y and offsets are applied to a block.
Synchronize Inventory Screen

Property. Select the down arrow to choose the property to run the utility. The default is the currently logged in property.

From Date/ To Date. Use these fields to select the block arrival date range to run the utility.

Rate Code. Select the down arrow to choose the rate codes to refresh rates.
