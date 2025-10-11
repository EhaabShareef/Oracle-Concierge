# Why Canï¿½t Some Items Be Translated 

**Topic**: Why Can
**Category**: General
**Source**: Why Can\General\Why Canï¿½t Some Items Be Translated_.md
**Generated**: 2025-10-09T10:55:29.084Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Why Can

---

## Documentation Content

# Why Canï¿½t Some Items Be Translated?

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/why_cant_some_items_be_traslated_23484.htm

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
Why Canï¿½t Some Items Be Translated?

Once you have completed translation you may see that some of the labels still display in English. There could be two reasons for this:

The item is not translation compatible.
Some of the items are part of data; i.e., data entered in configuration could be shown as labels, which still display in English.
Note: Basically, all the records to be translated are considered messages. Additional “pop up” messages, such as “Do you want to save?” can also be translated.
Button Labels

A button label is the text that appears on a button. Certain buttons found on screens that display when an LOV is selected, such as Find, OK, and Cancel are translated via Oracle resource files. They do not have runtime properties and cannot be changed programmatically. As with Oracle Messages, the button labels are based upon the NLS_LANG registry setting. OPERA defaults these settings on the client and application server to English.

Report Titles

Report titles are not translatable. However, in OPERA the property can always define a report name in its language via the Report Setup screen.
New Forms or Fields Added in between Builds

New forms or fields added in between builds might not be translatable until the next build is released.
Oracle Messages

The item might be an Oracle message. Oracle languages are based upon the NLS_LANG registry setting. OPERA defaults these settings on the client and application server to English.
OPERA Product Name

Every effort has been made to ensure that the product name “OPERA” is not translatable. However, if you should come across the word “OPERA” within the translator, do not translate.

See Also

Language Codes
Wildcard Characters and Access Keys
Replace All and Common Messages
First Translation Step
Preview and Testing
Messages Do Not Have a Form Name
Planning to Deploy in a Site?
Introduction to the Translation Studio
