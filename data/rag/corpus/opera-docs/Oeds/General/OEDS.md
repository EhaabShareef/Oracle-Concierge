# OEDS

**Topic**: Oeds
**Category**: General
**Source**: Oeds\General\OEDS.md
**Generated**: 2025-10-09T10:55:22.655Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Oeds

---

## Documentation Content

# OEDS

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/support_utility_oeds.htm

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
OEDS
Compare Channel Code for Resort A from DB_1 configuration with Channel Code for Resort B from DB_2

Select Configuration Comparison menu and click OEDS tree information.
If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Select Channel Code for Resort A as Source Property and click Export To File. Enter the file name and click Save.
Once you save the file you can close SU, take the generated file (for example, HYATT.gz) and save it on your machine, or take it to the next server that has access to connect to other DB (DB_2), which has the resort you would like to compare this export to.

To connect SU to DB_2, again follow the initial steps to get and connect SU. See Download Support Utility and connect to Database for details.
On the Select Channel Code and Source Property screen, select Channel Code for Resort B as Source Property. Do not choose anything from Compare Property list of values, click Import From File. Select your *.gz file (for example, WEST.gz) and upload the required file.
Once the file is imported, Compare Property will display the Channel Code for the Resort A you have imported. Click Continue.
Click OEDS Settings to view comparisons for OEDS parameters and OEDS conversions. The comparison data may take some time to appear.
You can click the download icon   on top right corner to download the results in CSV file format.Compare Channel Code for Resort A with Channel Code for Resort B within same DB

Select Configuration Comparison menu and click OEDS tree information.
If the database connection has not been established, connect to the database by providing the required connection credentials when the database dialog box appears.

Select Channel Code for Resort A as Source Property.
Select Channel Code for Resort B as Compare Property.
Once both the Channel Code for Resort A and Resort B are selected click Continue.
Click OEDS Settings to view comparisons for OEDS parameters and OEDS conversions. The comparison data may take some time to appear.
 You can click the download icon   on the top right corner to download the results in the CSV file format.
