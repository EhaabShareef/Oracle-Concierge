# FINANCIAL DAILY STATISTICS DATE TYPE Application Setting

**Topic**: Financial
**Category**: Application Settings
**Source**: Financial\Application Settings\FINANCIAL DAILY STATISTICS DATE TYPE Application Setting.md
**Generated**: 2025-10-09T10:55:19.438Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Financial

---

## Documentation Content

# FINANCIAL DAILY STATISTICS DATE TYPE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/financial_daily_statistics_date_type_param.htm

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
FINANCIAL DAILY STATISTICS DATE TYPE Application Setting

Group.  GENERAL

Type.  Setting

Application.

PMS

S&C

ORS

Description. Use of Transaction or Business date for populating FINANCIAL_STAT_DAILY table. After changing this parameter run utility "Synchronize Financial Statistics" under Synchronize Utilities. This is a one time process that synchronizes FINANCIAL_STAT_DAILY based on the configured setting in OPERA. If using OBI then you will also need to Run Utility "Synchronize OBI Data Mart Utility" if using a remote instance of OBI. After both steps have been completed you will also be required to REBUILD the OBI cubes.

Internal Name. OBI_FINSTATDAILY_DATE_TYPE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

TRX - Transaction Date

BUS - Business Date

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
