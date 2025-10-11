# FISCAL XML RETRIEVAL VIA SERVLET Application Setting

**Topic**: Fiscal Xml
**Category**: Application Settings
**Source**: Fiscal Xml\Application Settings\FISCAL XML RETRIEVAL VIA SERVLET Application Setting.md
**Generated**: 2025-10-09T10:55:19.489Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Fiscal Xml

---

## Documentation Content

# FISCAL XML RETRIEVAL VIA SERVLET Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/fiscal_xml_retrieval_via_servlet_param.htm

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
FISCAL XML RETRIEVAL VIA SERVLET Application Setting

Group. CASHIERING

Type. Parameter

Application. PMS, S&C,  VOS

Description. Specifies using the servlet mechanism to access the Fiscal XML file during communication with the fiscal executable, and deletes the Fiscal XML file from the webtemp folder upon retrieval.

Internal Name. FISCAL XML RETRIEVAL VIA SERVLET

Property Determination.

Activation / Inactivation Rules. 

This is available only in environments not using Shared Security Services (i.e., premise).

And one of the following must be active:

ï¿½ The CASHIERING > FISCAL FOLIO PRINTING application parameter.

ï¿½ The CASHIERING > FISCAL PAYMENTS application function.

Available Values.

Y-Yes

N-No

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

Notes.

Data is returned from a BLOB (binary large objects), not from reading an XML file from the webtemp directory.
