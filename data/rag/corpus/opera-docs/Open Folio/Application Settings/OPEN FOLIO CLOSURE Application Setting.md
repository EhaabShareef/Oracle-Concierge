# OPEN FOLIO CLOSURE Application Setting

**Topic**: Open Folio
**Category**: Application Settings
**Source**: Open Folio\Application Settings\OPEN FOLIO CLOSURE Application Setting.md
**Generated**: 2025-10-09T10:55:22.723Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Open Folio

---

## Documentation Content

# OPEN FOLIO CLOSURE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/open_folio_closure_param.htm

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
OPEN FOLIO CLOSURE Application Setting

Group.  Cashiering

Type.  Setting

Application.  PMS

Description.  Determines when an open folio needs to be closed.  If IMMEDIATE, the user cannot leave the billing screen with an open folio.  If UNRESTRICTED, the user will be allowed to leave the billing screen with a folio in an open status.

Internal Name. OPEN_FOLIO_CLOSURE

Property Determination. The Cashiering>Open_Folio_Closure application setting determines when an open folio needs to be closed.  If IMMEDIATE, the user cannot leave the billing screen with an open folio. The folio must be settled at checkout and can be reopened anytime before night audit. Once reopened, additional postings will be allowed although the folio must be closed before the user can exit the billing screen. If UNRESTRICTED, the user will be allowed to leave the billing screen with a folio in an open status and may close the folio at some other time.

Activation / Inactivation Rules. 

<none>

Available Values.

IMMEDIATE

UNRESTRICTED

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

OPEN FOLIO function to be active.

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
