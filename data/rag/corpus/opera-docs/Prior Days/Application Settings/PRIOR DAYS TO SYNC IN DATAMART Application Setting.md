# PRIOR DAYS TO SYNC IN DATAMART Application Setting

**Topic**: Prior Days
**Category**: Application Settings
**Source**: Prior Days\Application Settings\PRIOR DAYS TO SYNC IN DATAMART Application Setting.md
**Generated**: 2025-10-09T10:55:24.300Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Prior Days

---

## Documentation Content

# PRIOR DAYS TO SYNC IN DATAMART Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/PRIORDAYSTOSYNCINDATAMARTApplicationSetting_param.htm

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
PRIOR DAYS TO SYNC IN DATAMART Application Setting

Group.  GENERAL

Type.  Setting

Application.

OBI

PMS

ORS (Global)

Description. Indicates the number of days, prior to and including the current business date, that OPERA will include for updating and synchronizing financial statistics in datamarts. This setting ensures that all financial data is captured and recalculated, including data from the selected past date, that may have been adjusted or changed since the last datamart synchronization. This setting affects datamarts synchronized through Utilities>ORS or PMS>Synchronize Utilities>Synchronize Financial Statistics, and the Night Audit procedure Setup>End of Day Sequence>Procedures>Final Procedures>End of Day Final Procedure - Populates Financial Daily Statistics for Datamart from Financial Transactions Table (data_mart_api.populate_stat_daily). If this setting is not modified, the default number of days that will be included in the datamart synchronization is three.

Internal Name. SYNC_PRIOR_DAYS_DATAMART

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

3 days is the default active value. Can be changed to a greater or lesser number.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Utilities>ORS or PMS>Synchronize Utilities>Synchronize Financial Statistics

Configuration>Setup>End of Day Sequence>Procedures>Final Procedures>Populates Financial Daily Statistics for Datamart from Financial Transactions Table

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
