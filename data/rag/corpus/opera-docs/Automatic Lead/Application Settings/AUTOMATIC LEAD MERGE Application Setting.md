# AUTOMATIC LEAD MERGE Application Setting

**Topic**: Automatic Lead
**Category**: Application Settings
**Source**: Automatic Lead\Application Settings\AUTOMATIC LEAD MERGE Application Setting.md
**Generated**: 2025-10-09T10:55:14.640Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Automatic Lead

---

## Documentation Content

# AUTOMATIC LEAD MERGE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_lead_to_booking_merge_param.htm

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
AUTOMATIC LEAD MERGE Application Setting

Group.  LEAD

Type.  Parameter

Application.

ORS

Description. Activate lead merge functionality.

Internal Name. AUTO_LEAD_TO_BOOKING_MERGE

Property Determination. When this parameter is set to Y, when a booking arrives in SFA via OXI with a block code and arrival / departure dates that match an existing lead exactly, the incoming booking will be automatically merged with the existing lead. Subscription details to remote property are retained upon merging. This functionality should ONLY be activated when SFA leads are sent via email communication to remote properties, and the remote properties manually enter the lead into their system. This would generally only occur when the remote property uses OPERA PMS in conjunction with a non-OPERA S&C system.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No (default)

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

Other Areas.

<none>
