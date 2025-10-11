# OXI DATAMART Parameters for OXI

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI_DATAMART Parameters for OXI.md
**Generated**: 2025-10-09T10:55:23.215Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI_DATAMART Parameters for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_datamart_para_oxi_1.htm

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
OXI_DATAMART Parameters for OXI

This parameter is for delivery of datamarts into OCIS datamart tables from OPERA PMS. These reports can be used by ORS/OCIS and by OPERA Business Intelligence (OBI).
Datamart messages are sent from OPERA PMS when the datamarts are populated during the Night Audit procedure (as opposed to waiting until the Night Audit is complete or the business date is closed). This ensures that information in OBI is current if Income Audit is used at the property.
To set up the Night Audit, ensure that the user is granted the permission End of Day>Night Audit Setup.
Go to System Configuration>Setup>Business Events>Configuration, select the module NIGHT AUDIT and the Action Type NA DATAMART, with the Data Element BUSINESS DATE checked.
Start the Night Audit by accessing End of Day Routine>Night Audit Procedure.

Buttons

Copy. This feature is only available when a user is assigned the OXI_PARAMETERS permission for the affected property. This function allows you to copy parameters and settings to other properties in a Centrally Hosted environment.
OXI Datamart Parameter

OXI Parameter Name

Parameter Description

Recommended Setting

SEND DATAMART MESSAGES

-> Direction: Data from OPERA To External System.

Set to N to disable or a combination of other choices to enable desired messages.

N: None.

F: Financial daily statistics.

M: Manager's report.

R: Reservation daily statistics.

S: Reservation Summary.

P: SC Booking Production.

O: SC Rooms Status Snapshot.

C: SC Catering Revenue.

U: Catering Production.

T: Catering Snapshot.

A: Room Category Inventory.

B: Allotment Daily Statistics.

N - If there is no OCIS active in the receiving side.
