# FOLIO EMAILING COPY LEGEND Application Setting

**Topic**: Folios
**Category**: Application Settings
**Source**: Folios\Application Settings\FOLIO EMAILING COPY LEGEND Application Setting.md
**Generated**: 2025-10-09T10:55:19.589Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Folios

---

## Documentation Content

# FOLIO EMAILING COPY LEGEND Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/folio_emailing_copy_legend_param.htm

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
FOLIO EMAILING COPY LEGEND Application Setting

Group. CASHIERING

Type. Setting

Application.

PMS

Description. When a folio is being emailed this setting will determine if the Original or the Copy will be emailed.

Internal Name. FOLIO_EMAILING_COPY_LEGEND

Property Determination.

Activation / Inactivation Rules. 

FOLIO EMAILING (1-8) application setting must be set to Yes or No, and FOLIO COPY LEGEND must be set to W (Watermark).

Available Values.

ORIGINAL

COPY

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

CASHIERING > FOLIO EMAILING (1-8) application setting

CASHIERING > FOLIO COPY LEGEND application setting

CASHIERING > PERMANENT FOLIO STORAGE application parameter

Affected Areas

Menus / Screens / Fields.

Folio Copy Legends screen

Folio History screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

When set to ORIGINAL and the folio is e-mailed and printed at the time of check out (for example), the e-mail will show the text configured in the Folio Copy Legend screen for Code EMAIL ORIGINAL and any printed copies will show '1st Copy of Invoice', '2nd Copy of Invoice', etc.

When set to COPY and the folio is e-mailed and printed at the time of check out, printed folios will show 'Original', '1st Copy of Invoice', etc., and the e-mail will show the text in the configured Folio Copy Legend screen for Code EMAIL COPY.

In a scenario where the copy is e-mailed and the folio is e-mailed but not printed at the time of check out, OPERA marks the e-mailed folio as 'Original'. This prevents a scenario where no original exists. The same applies when the original is set to be e-mailed and the folio is only printed at the time of check out.
