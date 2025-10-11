# Schema Management (PMS Analyze)

**Topic**: Schema Management
**Category**: General
**Source**: Schema Management\General\Schema Management (PMS Analyze).md
**Generated**: 2025-10-09T10:55:26.958Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Schema Management

---

## Documentation Content

# Schema Management (PMS Analyze)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/pms_analyze.htm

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
Schema Management (PMS Analyze)

When the Schema Management user permission is active, the Schema Management Utility (Utilities>Tools>Schema Management) displays the Schema Management Utility screen. This utility is used by Oracle database administrators for researching and analyzing database status, inventory, connectivity, and performance issues.

Note: When schema maintenance is in progress, the OXI Processor will be disabled by the schema maintenance utilities.
Schema Management Utility Screen

This screen shows the User Name, Database Alias, and Current Fix version number of the OPERA application currently in use.

Enter the Opera Hotel Version number, Build No., and Fix No. in the appropriate fields.

DB Status. Displays the Object Name, Object Type, and Status, in addition to the total number of invalid database objects, and disabled triggers, and disabled constraints. From this screen, the database administrator can Compile, Show Errors, Refresh, and Close the screen.

Inventory. Available when the Opera Hotel Version, Build No., and Fix No. fields have values entered into them, select to display the Object Type and Total number of valid objects in the database. Click Add to File to create a file (Yes/No) as inventory_check.txt in the FIU (Fidelio Implementation Utility) folder and press OK, then Close to close the screen.

New. Displays the New Instance Connection where you can enter Username, Password and DB Instance to create a new instance connection. Press OK to continue or Cancel to exit the screen.
