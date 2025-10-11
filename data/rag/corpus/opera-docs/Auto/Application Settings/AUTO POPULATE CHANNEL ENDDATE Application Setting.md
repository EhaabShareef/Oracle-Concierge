# AUTO POPULATE CHANNEL ENDDATE Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO POPULATE CHANNEL ENDDATE Application Setting.md
**Generated**: 2025-10-09T10:55:14.585Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO POPULATE CHANNEL ENDDATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_populate_channel_enddate_para.htm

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
AUTO POPULATE CHANNEL ENDDATE Application Setting

Group.  OEDS

Type.  Parameter

Application.

PMS

ORS (global)

Description. Auto-populate Channel End Date based on Rate Header Booking End Date. When this parameter is active, the Channel End Date is automatically updated based on the Rate Header Booking End Date using the following logic:

If the Rate Code End Date and the Channel Booking End Date are the same, and the Rate Code End Date is updated, the Channel Booking End Date will be updated.
If the Rate Code End Date and the Channel Booking End Date are not the same, and the Rate Code End Date is updated:
If the Channel Booking End Date is in the past (less than the System Date), then the Channel Booking End Date is not be updated.
If the Channel Booking End Date is not in the past (is greater than or equal to the System Date), then the Channel Booking End Date will be updated to match the new Rate Code End Date.
Internal Name. AUTO_POPULATE_CHANNEL_ENDDATE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No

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
