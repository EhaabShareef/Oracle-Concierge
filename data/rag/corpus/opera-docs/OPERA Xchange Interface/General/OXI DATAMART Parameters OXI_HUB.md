# OXI DATAMART Parameters OXI HUB

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI DATAMART Parameters OXI_HUB.md
**Generated**: 2025-10-09T10:55:23.051Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI DATAMART Parameters OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_datamart_para_oxi_hub.htm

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
OXI DATAMART Parameters OXI_HUB

Parameter Name

Parameter Value

Direction of transmission which parameter applies.

Parameter Description

Recommended Setting

BYPASS CONVERSION DM

(see description)

-> Direction: Data from external system to OPERA

Valid values are  RMNSTCYVD and X. RMNSTCYVD means that when conversion fails for a particular field the record is not staged and the value from the external system is inserted in the OPERA Datamart record. Mapping for each field is

R : RATE CODE

M : MARKET CODE

N : CHANNEL CODE

S : SOURCE CODE

T : ROOM TYPE

C : COUNTRY CODE

Y : NATIONALITY

V : VIP CODE

D : TRX CODE

For example if the parameter has values MS then

if no conversion for the incoming market code (M) is found the record is not staged and external value gets inserted.

if no conversion for Channel (N) is found then the record is staged until conversion is created or external value is changed to a convertible value.
