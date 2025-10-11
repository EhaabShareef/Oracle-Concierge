# Languages

**Topic**: Languages
**Category**: General
**Source**: Languages\General\Languages.md
**Generated**: 2025-10-09T10:55:21.196Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Languages

---

## Documentation Content

# Languages

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/languages_2.htm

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
Languages

Languages are used to denote which language the guest prefers to speak and to determine if the folios and mailings should be printed in different languages depending on the guest language code. Language codes can also be used to translate interface texts, messages, and folios into that default language. Select System Configuration > Profile > Geographical Data > Languages to access the Languages screen.
Display Grid

Language Code. A user definable code that identifies a language (E, F, G, I).

Description. The full text language name associated with the code (English, French, German, Italian).

Trans Language. This attribute is required for the Translation Studio program.
Adding or Editing a Language Code

Select Languages to display a list of the existing language codes. Select New to create a new code, or Edit to change a code. The Languages - New/Edit screen displays.

Language Code. Enter a language code that easily identifies the language. When entering language codes, Interfaces normally can only translate one character in the translation tables. Although OPERA can support more, it is recommended that you limit the language codes to one character.

Description. Enter the name of the language.

Translation Language . Select the translation language and description from the list of values. If no translation language is selected, OPERA internally defaults to English for that language.

Report Date Language. Select the down arrow to choose the report date language from the list of values. Date elements that might be spelled out, like the day-of-week or the month, will be represented correctly in the report language if this field is filled.

The list of values shows both the Locale language code (ISO 639) and the Oracle NLS language, as applicable. For BI Publisher reports (see Stationery Editor for details), you can specify a variation (called the Locale language) of base languages that differ across geographical, political, and cultural regions. For example, Brazilian Portuguese—Portuguese/Brazil (pr_BR), versus Portuguese that is spoken in Portugal—Portuguese/Portugal (pt_PT). For non-BI Publisher reports (i.e., Oracle reports), the language listed in the NLS Language column will be used.

Note: When BI Publisher reports are used, and are configured in languages other than English, a Language Locale MUST be specified as Report Date Language. Standard Report Date Language codes without a Locale attribute will not translate dates for BI Publisher reports.

Address Doctor Script. (Only available with AddressDoctor V5) Define a specific language for the script that AddressDoctor should use to return the results. The options are:

DATABASE
POSTAL_ADMIN_PREF
POSTAL_ADMIN_ALT
LATIN - This is the default. When this Address Doctor Script is selected, a Greek address for example, would be returned in Latin script (Romanized). (If selected, English is available as a selection in the LOV for AddressDoctor Language)
LATIN_ALT (If selected, English is available as a selection in the LOV for AddressDoctor Language)
LATIN_1 (If selected, English is available as a selection in the LOV for AddressDoctor Language)
ACSCII_SIMPLIFIED (If selected, English is available as a selection in the LOV for AddressDoctor Language)
ASCII_EXTENDED (If selected, English is available as a selection in the LOV for AddressDoctor Language)
PRESERVE_INPUT
Note: If the Address Doctor Script and/or Address Doctor Language are selected for a specific language code, address records that use that language code are cleansed using the language-specific script and language, rather than the globally set script and language defined in Configuration > Profile > AddressDoctor Setup. Address records that do not use the Address Doctor Script and/or Address Doctor Language in the address are cleansed with the globally set script and language.

Address Doctor Language. (Available when either ADDRESSDOCTORV4 or ADDRESSDOCTORV5 is selected as the default address cleansing system via the application setting Profiles > Address Cleansing System.) Select the Address Doctor Language from the list of values. If no Address Doctor Language is selected here, OPERA will default to the language selected under Configuration > Profile > Address Doctor Setup.

ADDRESSDOCTOR4 has the following languages available for selection:

PFL_DATABASE
PFL_LATIN_SCRIPT
PFL_PREFERRED_BY_POSTAL_ADMIN
PFL_PRIMARY
PFL_SECONDARY
PFL_LANG_EN
For ADDRESSDOCTOR5, the following languages are available:

PFL_DATABASE
PFL_LANG_EN
PRESERVE_INPUT
Note: The Address Doctor documentation contains more details on the required settings.

See Also

About Geographical Data
Address Doctor Setup
About Profiles Configuration
