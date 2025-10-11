# FOLIO EMAILING (1-8) Application Setting

**Topic**: Folios
**Category**: Application Settings
**Source**: Folios\Application Settings\FOLIO EMAILING (1-8) Application Setting.md
**Generated**: 2025-10-09T10:55:19.587Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Folios

---

## Documentation Content

# FOLIO EMAILING (1-8) Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/folio_emailing_(1-8)_param.htm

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
FOLIO EMAILING (1-8) Application Setting

Group.  CASHIERING

Type.  Setting

Application.

OPMS

S&C

Description. Create and email folios for guest windows 1-8.

When FOLIO EMAIL PER WINDOW parameter is active, the purpose of the FOLIO EMAILING (1-8) setting will be to determine if the EFolio check box on the Multiple Payments screen will be checked by default or not. If set to Yes, then EFolio check box will be checked by default if Allow Email is checked on the Profile. If set to No, then EFolio check box will not be checked by default even if Allow Email is checked on the Profile.

Internal Name. FOLIO_EMAILING

Property Determination. Email folio at time of settlement. This setting determines whether the Email Folio check box appears on the Payment screen at the time of settlement, and if so, whether it is checked or unchecked by default.

Activation / Inactivation Rules. 

This setting is not available if Cashiering>Folio Copy Legend is set to Y.

Available Values.

Yes - Email Folio appears on Payment screen and is checked by default.

No - Email Folio appears on Payment screen and is unchecked by default.

Never - (Default) Email Folio check box is hidden on the Payment screen.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing>Payment screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
