# IFC

**Topic**: Ifc
**Category**: General
**Source**: Ifc\General\IFC.md
**Generated**: 2025-10-09T10:55:20.581Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ifc

---

## Documentation Content

# IFC

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/support_utility_ifc.htm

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
IFC
Compare IFC Type for Resort A from DB_1 configuration with IFC Type for Resort B from DB_2

Select Configuration Comparison menu and click IFC tree information.

If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Select any IFC Type for Resort A as Source Property and click Export To File. Enter the file name and click Save.
Once you save the file you can close SU, take the generated file (for example, XML.gz) and save it on your machine, or take it to the next server that has access to connect to other DB (DB_2), which has the resort you would like to compare this export to.

To connect SU to DB_2, again follow the initial steps to get and connect SU. See Download Support Utility and connect to Database for details.
On the Select IFC Type and Source Property screen, select IFC Type for Resort B as Source Property. Do not choose anything from Compare Property list of values, click Import From File. Select your *.gz file (for example, WEST.gz) and upload the required file.
Once the file is imported, Compare Property will display the IFC Type for Resort A you have imported. Click Continue.
Click IFC Settings to view IFC parameters and IFC CC Interface comparisons. The comparison data may take some time to appear.
You can click the download icon   on top right corner to download the results in CSV file format.Compare IFC Type for Resort A with IFC Type Resort B within same DB

Select Configuration Comparison menu and click IFC tree information.
If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Select IFC Type for Resort A as Source Property.
Select IFC Type for Resort B as Compare Property.
Once both the IFC Type for Resort A and IFC Type for Resort B are selected click Continue.
Click IFC Settings to view IFC parameters and IFC CC Interface comparisons. The comparison data may take some time to appear.
You can click the download icon   on the top right corner to download the results in the CSV file format.
