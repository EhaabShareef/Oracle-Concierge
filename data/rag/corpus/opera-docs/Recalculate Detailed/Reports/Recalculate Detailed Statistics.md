# Recalculate Detailed Statistics

**Topic**: Recalculate Detailed
**Category**: Reports
**Source**: Recalculate Detailed\Reports\Recalculate Detailed Statistics.md
**Generated**: 2025-10-09T10:55:25.391Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Recalculate Detailed

---

## Documentation Content

# Recalculate Detailed Statistics

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/recalculate_detailed_statistics.htm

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
Recalculate Detailed Statistics

The Recalculate Detailed Statistics Utility, Utilities > Synchronize Utilities > Recalculate Past Daily Statistics > Recalculate Detailed Statistics, recalculates daily reservation and profile statistics for a specified date range that are then repopulated in the statistics table.

Note: When a migration is running, the Recalculate Past Daily Statistics menu option is disabled in order to prevent recalculating statistics.

This utility is used when a discrepancy in reported statistics is identified by your property. Also, when a property is upgrading to a new version, the Version Release Notes will indicate if this utility needs to be run to capture new statistical values, so that new functionality for reporting can be used.

This utility can be used in conjunction with the Utility > Synchronize Inventory in order to update the forecast values, which is considered anything for the current  business date and forward.

Note: If users are logged into the property, a date range of one month can be specified to be recalculated. If no users are logged in to the property, a date range of up to three months can be specified.

Date ranges entered should not be equal to or greater than the business date for the property. When the date range is entered, select the OK button to recalculate the statistic details for everyday in the date range.

See Also

Synchronize Inventory
