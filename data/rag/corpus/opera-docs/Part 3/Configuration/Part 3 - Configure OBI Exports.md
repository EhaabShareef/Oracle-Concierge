# Part 3 - Configure OBI Exports

**Topic**: Part 3
**Category**: Configuration
**Source**: Part 3\Configuration\Part 3 - Configure OBI Exports.md
**Generated**: 2025-10-09T10:55:23.780Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Part 3

---

## Documentation Content

# Part 3 - Configure OBI Exports

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/obi_part_3_configure_obi_exports.htm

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
Part 3 - Configure OBI Exports

Note: Configure OBI Keywords before starting this part of the process. See OBI Setup, "Assign OBI Keywords" section for information on this.

OBI exports must be configured and sent to the cloud environment. Once configuration is complete, the OXI processor will pick up the OBI exports and upload the data from PMS/ORS to an OXI Servlet hosted on the OBI Cloud. In PMS, the OBI exports will be included in the Night Audit Exports process. In ORS, you will schedule a job through OPERA Scheduler and the exports will be sent as part of the BI Client - Export Daily Data to BI Cloud job.

The OBI export configuration process involves two parts:

Configuring the OBI Exports
Generating the OBI Export DataConfiguring the OBI Exports

Ensure the below requirements are met:

The General > OBI CLIENT SETUP parameter is set to Y.
The OBI Client Group > OBI CLIENT SETUP permission is granted to the user.
Select Setup > Configuration > Setup > Client Business Intelligence Setup > Configure OBI Exports to open the OBI Client Export Configuration screen.
Complete the following fields:

Cube

Select the down arrow and choose data cubes from the list of values. The system will generate the corresponding Dimension and Datamart exports for the selected cubes.

Interface

 Select the down arrow and choose an external interface for the export.

Override  Configuration (optional)

Select to override the existing export configuration. When selected, the system will inactivate the existing export and generate a new one.

Select OK to save the export configuration.
Note: When you select OK, the OBI exports (see "Generating the OBI Export Data" below) will auto populate on the Export File List screen.
Generating the OBI Export Data

Select Setup > Configuration > Setup > Client Business Intelligence Setup > OBI Exports to open the Export File List screen.
Select the Edit button.
Select Delivery Configuration. The Export File Delivery Configuration screen opens.
In the Host/URL field, verify the export is going to the correct server. This should be the server name entered for the OBI Export Receiver Server Name application setting.
Show Me

OBI Cloud Setup Part 3
