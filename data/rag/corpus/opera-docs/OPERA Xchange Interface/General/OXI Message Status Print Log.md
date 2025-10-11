# OXI Message Status Print Log

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI Message Status Print Log.md
**Generated**: 2025-10-09T10:55:23.133Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI Message Status Print Log

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_msg_status_printlog.htm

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
OXI Message Status Print Log

The OXI Message Status Print Log is accessed from the OXI Message Status screen (Interface Status>Message Status) by selecting the Print button. This report can be printed for either Messages to an External System or Messages from and External System. (See either topic for more information on Selection Criteria for these reports).

Note: When this Report help topic is printed, the output will display with a Landscape page orientation.
Report Data

This report captures error messages and warnings for a particular interface/property based on the selection criteria used on the OXI Message Status screen. This report (shown below as Messages from an External System) contains the following data, by column:

Interface ID. The interface ID used to recieve the message.

Property. Property Name.

Message ID. Unique message indentifier.

Ext. Ref No. Reference number associated with the External system.

Type. Type of error or warning for selected message. Prints from Highest to Lowest severity on this report.

Type E indicates the Highest Error Level. This error type will be highlighted in RED text.
Type O indicates an Oracle Error. This error type will be highlighted in RED text
Type W indicates a Low Level Warning. This error type will be highlighted in BLUE text.
Type T indicates an Optional Warning. This error type will be highlighted in BLACK text
Type R indicates an Result Optional Warning. This error type will be highlighted in BLACK text.
Primary Info. Contains key information that would be obtained in a message; for example the guest last/first name from a reservation message or the block code from a block message.

Text. Contains the explicit description of the warning or error that occurred for each message.
