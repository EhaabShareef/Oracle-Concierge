# OBI Client Synchronize Utility

**Topic**: Obi Client
**Category**: General
**Source**: Obi Client\General\OBI Client Synchronize Utility.md
**Generated**: 2025-10-09T10:55:22.596Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Obi Client

---

## Documentation Content

# OBI Client Synchronize Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_client_synchronize_utility.htm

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
OBI Client Synchronize Utility

The OBI Client Synchronize Utility allows you to synchronize OBI data by running the OBI data exports for a specific date range and for a specific file type. This utility can be used as a backup method for manually resyncing the OBI exports to the Cloud.

Select Setup > Configuration > Setup > Client Business Intelligence Setup > Synchronize Utility to open the OBI Client Synchronize Utility. For the Client Business Intelligence Setup menu options to be available in PMS or ORS, the below requirements must be met:

Requirements

The OPB_CBI OPERA Cloud BI Interface add-on license must be active.
The General > OBI Client Setup parameter must be set to Y.
The OBI Client Group > OBI CLIENT SETUP permission must be granted to the user.Export

File Type. Select the down arrow and choose file types for the data export.
Running the Utility

Before running the utility, ensure the below requirements are met:

The General > OBI Client Setup parameter is set to Y. The OBI Client Group > OBI CLIENT SETUP permission is granted to the user.
Go to Setup > Configuration > Setup > Client Business Intelligence Setup > Synchronize Utility to open the OBI Client Synchronize Utility.
On the Synchronize Utility, complete the following fields:

ALL (optional)

Select to run the OBI data export for all dates.

Range

Select to run the OBI data export for a specific date range.

From Date

(Available when Range is selected) Select the begin date for the date range.

To Date

(Available when Range is selected) Select the end date for the date range.

File Type

Select the down arrow and choose file types for the data export. The file types that are available for selection are configured using the OBI Client Export Configuration screen.

Select OK to run the OBI data export.
See Also

Implementing OBI Cloud Functionality
