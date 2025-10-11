# CONCEALED FOLIO STYLES Application Setting

**Topic**: Concealed Folio
**Category**: Application Settings
**Source**: Concealed Folio\Application Settings\CONCEALED FOLIO STYLES Application Setting.md
**Generated**: 2025-10-09T10:55:16.640Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Concealed Folio

---

## Documentation Content

# CONCEALED FOLIO STYLES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/concealed_folio_styles_param.htm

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
CONCEALED FOLIO STYLES Application Setting

Group. CASHIERING

Type. Setting

Application.

PMS

Description. Folio cannot be generated using the folio styles selected in this setting. The Folio Styles screen will exclude these folio style options. These will also not be available for selection as default AR, Cashiering, OEDS and Catering Folio Styles.

Internal Name. CONCEALED_FOLIO_STYLES

Property Determination. If a folio style that is dependent on a country mode is being selected for concealing, then OPERA will prompt that it cannot be deactivated as it is required per country mode. If a folio style that is dependent on a parameter is being selected for concealing, then OPERA will prompt to deactivate the parameter instead of concealing the folio style. If there are no default AR FOLIO STYLE, OEDS , Catering and FOLIO STYLES application settings set, then when editing the LOV for these settings, the folio styles concealed with the new setting will not be included.

Activation / Inactivation Rules. 

Available when the CASHIERING>FOLIO STYLES parameter is active.

Available Values.

Folio Styles

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Cashiering>Folio Styles

Folio History>Folio

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
