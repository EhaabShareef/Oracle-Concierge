# AUTO FOLIO SETTLEMENT PREFERENCE Application Setting

**Topic**: Auto Folio
**Category**: Application Settings
**Source**: Auto Folio\Application Settings\AUTO FOLIO SETTLEMENT PREFERENCE Application Setting.md
**Generated**: 2025-10-09T10:55:14.610Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto Folio

---

## Documentation Content

# AUTO FOLIO SETTLEMENT PREFERENCE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_folio_settlement_preference_param.htm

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
AUTO FOLIO SETTLEMENT PREFERENCE Application Setting

Group.  CASHIERING

Type.  Setting

Application.  PMS

Description. The setting will determine whether the charges on selected billing windows will first be transferred to window 8 and then settled using the payment type attached to window 8 or first settled on respected billing windows and then transferred to window 8. Irrespective of the value, charges settled to Direct Bill on any window will still not be transferred.

Property Determination. When this setting is active, the final screen displaying eligible reservations will be sorted by room number in ascending order and will not include reservations with a 0 balance.

Activation / Inactivation Rules. 

This setting will be available only when the 'Auto Folio Settlement' function is active.

Available Values.

There are two values:

Transfer and Settle - The charges on the selected billing windows will first be transferred to window 8 and then settled to the payment method on window 8. If none of the billing windows are selected for transfer, then OPERA will settle those billing windows that are associated with the selected Payment Types. The check box for Window 1 will be checked by default.
Settle and Transfer - The charges on the selected billing windows will first be settled based on the selected Payment Types and then transferred to window 8 if any of the windows are selected for transfer; if none of the billing windows are settled, then transfer of unsettled charges does not occur either, this will continue as is with existing functionality.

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
