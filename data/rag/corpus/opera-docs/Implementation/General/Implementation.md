# Implementation

**Topic**: Implementation
**Category**: General
**Source**: Implementation\General\Implementation.md
**Generated**: 2025-10-09T10:55:20.664Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Implementation

---

## Documentation Content

# Implementation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/implementation_23473.htm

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
Implementation

The implementation of the language that is shown is completely dynamic. OPERA uses the Language table (see the image below) and then a new field within the user configuration for the language that can be associated to the user. There is a default language, and based upon what has been displayed when the user logs on determines the language that is associated. A field in the Logon screen displays the default language if the General>Login Language application function is set to Y. The Logout [F8] quick key will also allow you to change the selected language.

If the application has not been translated, the default language is always in English.

If the data has been entered in German, for example, and the user logs in using a Spanish login, immediately all screens, messages, labels, etc. will be in Spanish, but the data that has been entered will remain in the original language.

OPERA does not translate codes but rather descriptions. For instance, all the user permissions and parameters and their descriptions have the capability to be translated, but the codes themselves remain in English so as not to cause serious issues.

The following items have a label or title and need to be translated. They are stored in the form translation table:

Button
Checkbox
Display Item
Tooltip
Prompt
Rdbtnlb
Lovcln1
Lovcln2
Lovttl
Mnulbl
Poplbl
Rep_Lbl - Report Labels
Rep_Mgr - NA Manager Report Labels
Frmttl
Tabttl
Altbl1
Altbl2
Altbl3
Altttl
Msg
Winttl

See Also

Introduction to the Translation Studio
Getting Started with the Translation Studio
Translation Studio Logon
Translation Main Screen
Translation Functions
Consideration when Upgrading from One Version to Another
Translation Studio Initial Installation Flow Chart
Translation Studio Version Upgrade Flow Chart
Hints and Instructions
