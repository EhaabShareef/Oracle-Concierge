# OBI Client Export Configuration

**Topic**: Obi Client
**Category**: Configuration
**Source**: Obi Client\Configuration\OBI Client Export Configuration.md
**Generated**: 2025-10-09T10:55:22.581Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Obi Client

---

## Documentation Content

# OBI Client Export Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_client_export_config.htm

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
OBI Client Export Configuration

The OBI Client Export Configuration screen allows you to configure the OBI Datamart and Dimension exports.

Select Setup>Configuration>Setup>Client Business Intelligence Setup>Configure OBI Exports to open the OBI Client Export Configuration screen. For the Client Business Intelligence Setup menu options to be available in PMS or ORS, the below requirements must be met:

Requirements

The OPB_CBI OPERA Cloud BI Interface add-on license must be active.
The General>OBI Client Setup parameter must be set to Y.
The OBI Client Group>OBI CLIENT SETUP permission must be granted to the user.
Cube. The data cubes that you will export. Select the down arrow and choose data cubes from the list of values. The system will generate the corresponding dimension and datamart exports for the selected cubes.

Interface. The external interface you will export to. Select the down arrow and choose an external interface for the export.

Override Configuration. (optional) Select to override the existing export configuration. When selected, the system will inactivate the existing export and generate a new one.

See Also

Implementing OBI Cloud Functionality
