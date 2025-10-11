# AUTO TRANSFER FOLIOS Application Setting

**Topic**: Auto
**Category**: Application Settings
**Source**: Auto\Application Settings\AUTO TRANSFER FOLIOS Application Setting.md
**Generated**: 2025-10-09T10:55:14.596Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Auto

---

## Documentation Content

# AUTO TRANSFER FOLIOS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/auto_transfer_ar_param_1.htm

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
AUTO TRANSFER FOLIOS Application Setting

Group.  AR

Type.  Parameter

Application.  PMS

Description.  Activate the automatic transfer for Front Office folios into AR.

Internal Name. AUTO_TRANSFER_AR

Property Determination. When end of day processing runs do you want the system to automatically transfer all the folios that were settled to Direct Bill into the respective AR account or do you want to manually move them through Transfer FO Data at you leisure?

Activation / Inactivation Rules. 

If function = Y, during end of day processing the artrx.napopulate_ar_tables procedure will automatically transfer the information directly into AR during the next end of day processing run.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When Cashiering>Accounts Receivables is set to N, the AR>Auto Transfer Folios application parameter is automatically set to N.

Affected Areas

Menus / Screens / Fields.

 ?AR>Transfer FO Data

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
