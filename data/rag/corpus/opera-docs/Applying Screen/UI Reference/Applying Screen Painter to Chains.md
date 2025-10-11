# Applying Screen Painter to Chains

**Topic**: Applying Screen
**Category**: UI Reference
**Source**: Applying Screen\UI Reference\Applying Screen Painter to Chains.md
**Generated**: 2025-10-09T10:55:14.282Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Applying Screen

---

## Documentation Content

# Applying Screen Painter to Chains

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/31288.htm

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
Applying Screen Painter to Chains

There are two ways to copy screen painter data to chains: through screen painter templates and by exporting/importing data through OPERA SMT. The most convenient and fastest method is Screen Painter Templates.
Screen Painter Templates

Screen painting can be applied to a chain and multiple chains using a template.

The template name is assigned to the chain by the user through the application setting General>Screen Painter Template. By default, the application setting template name value is set to the chain code of the current property. To create a new template name, enter the name in the Value field. The template name does not have to match an existing chain code. The new template name can be free format, while avoiding special characters. The template is located in the same table as the chain code: dynamic_fields table.
When forms in Configuration>Setup>Screen Design>Screen Painter are screen painted, records are created in the dynamic_fields table and the template applies changes to all properties in the associated chain. Some considerations to remember:
A screen painter template is per chain.
Screen painting is only applied to properties in the chain with the specified template.
The same template can be used for different chains in a schema (when assigned in the application setting General>Screen Painter Template).
Different templates can be used for different chains in a schema. (when assigned in the application setting General>Screen Painter Template).
When screen painting in ASP Mode, the template name is identified in the title bar of the form being painted.
When migrating chains having screen painted forms into an existing chain or a new chain, using OPERA to Hosting (O2H) Utility, the screen painter template eliminates downtime. Export/Import Chain Data with OPERA SMT

Screen painter dynamic fields can be imported/exported to/from chains through SMT>Schema Management>Screen Painter Data. This can be done to/from an ASP-Mode chain or a non-ASP Mode chain. This procedure should be done by an OPERA supervisor or OPERA support.
Export

In the Schema Management section, select Screen Painter Data to export Screen Painting information.

This option will extract all the screen painter related data and create a compressed *.scz file.

To export, select Export Screen Painter Data. The exported data will be written to a file with the format <schema name>screen_data.scz in the folder where the Opera_SMT tool being executed resides.
Example: Connected to V43opera1, screen painter data will be written to V43Opera1screen_data.scz.
Import

To import screen painting data from a *.scz file.  Enter the file name or click on [ ï¿½ ] to browse for a file.
Note: Importing Screen Painting data will overwrite any existing data in the dynamic_fields table. Existing screen painting information will be lost!

When you click on Import Screen Painter Data Opera_SMT will verify that the file exists and is a valid *.scz file. Opera_SMT will also check the file version against the OPERA Schema version. When the versions do not match, Opera_SMT will display a warning message.
On completion of the import you will see the following message "Screen Painter Data imported successfully."
After importing screen painting data, it is necessary to recompile conditions in Screen Painter. Opera_SMT lists all the forms that need to be recompiled.

See Also

Screen Painter Overview
Screen Painter Specifications
