# PERMANENT FOLIO STORAGE Application Setting

**Topic**: Permanent Folio
**Category**: Application Settings
**Source**: Permanent Folio\Application Settings\PERMANENT FOLIO STORAGE Application Setting.md
**Generated**: 2025-10-09T10:55:23.899Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Permanent Folio

---

## Documentation Content

# PERMANENT FOLIO STORAGE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/permanent_folio_storage_param.htm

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
PERMANENT FOLIO STORAGE Application Setting

Group.  CASHIERING

Type.  Parameter

Application.

PMS

S&C

OVOS

Description. Storage of printed folios to be viewed/printed without re-generation.

Internal Name. PERMANENT_FOLIO_STORAGE

Property Determination. Activating this parameter allows a property to store an exact copy of a folio as a PDF when it is created. If the saved folio is being viewed or re-printed, then it is pulled from the stored PDF folio. The copies of the folios are stored in the location of, for example, D:\micros\opera\export\<schema_name>\<resort>\folios\<business date>.

Note: When set to Y, the "Do you want to print/preview an Invoice?" prompt will not display.

Activation / Inactivation Rules. 

Properties that will be activating this functionality will have to ensure that adequate back up space is in place as Oracle will not be responsible for any legal implications in case these folios are lost, for example hard disk failure, etc.

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

The Cashiering>Folio Printing (1-8) application setting must be set to ALWAYS or YES.
To use this functionality with AR, the AR>No Modify Invoice application parameter must be set to Y.
To use the Permanent Folio Storage functionality with Remote Check Out, be sure that a printer is defined for the IFC>Video Check Out Printer application setting.
When this parameter is set to Y, the Cashiering>Permanent Folio Storage File Name Format application setting becomes available.

Affected Areas

Menus / Screens / Fields.

Cashiering > Billing

Cashiering > Cashier Functions > Folio History

Billing Screen > Folio > Folio Options (When set to Y, the close button will not display.)

Reports & Report Forms.

Folios

Permissions.

<none>

Notes.

For folios that were created before the activation of this parameter, they will be re-generated and NOT stored as a PDF when printed or viewed from Folio History.
For properties using a Kiosk Interface, the Guest Stationary option will have to be set to Print or Generate File on the Kiosk Interface Configuration screen for this functionality to properly work.
