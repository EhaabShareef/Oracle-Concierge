# Language Codes

**Topic**: Language Codes
**Category**: General
**Source**: Language Codes\General\Language Codes.md
**Generated**: 2025-10-09T10:55:21.191Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Language Codes

---

## Documentation Content

# Language Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/language_codes_23479.htm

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
Language Codes

The Translation Studio uses ISO language codes. These codes must be linked to the language that you want to be translated. To do this, select Configuration>Profile>Geographical Data>Languages. Since the base language is English, this is the one exception to the rule. English is not using the ISO code in OPERA because all of the code refers to English as E.

The language code must be unique. For example if S is entered as the language code for Spanish, it cannot be entered as a code again. However multiple language codes can be linked to the same ISO language code. If S is linked to the ISO Code for Spanish (ES), and if a user also wants to create a language code as M linked to the ISO Code ES, this is allowed. The language code selected on the Employee form determines which translation is viewed. If employee “Tom’s” language is set to S, and “Bob’s” is set to M, both will see the Spanish translation since Translation Studio views the ISO language code.

In the situation where there may be two different dialects for the same base language but there is only one ISO language code, contact the Product Management team in Naples for the creation of a second ISO language code.

See Also

Wildcard Characters and Access Keys
Replace All and Common Messages
First Translation Step
Preview and Testing
Why Can’t Some Items Be Translated?
Messages Do Not Have a Form Name
Planning to Deploy in a Site?
Introduction to the Translation Studio
