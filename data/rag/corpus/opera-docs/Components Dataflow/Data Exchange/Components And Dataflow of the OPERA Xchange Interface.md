# Components And Dataflow of the OPERA Xchange Interface

**Topic**: Components Dataflow
**Category**: Data Exchange
**Source**: Components Dataflow\Data Exchange\Components And Dataflow of the OPERA Xchange Interface.md
**Generated**: 2025-10-09T10:55:16.621Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Components Dataflow

---

## Documentation Content

# Components And Dataflow of the OPERA Xchange Interface

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/components_and_dataflow_of_the_oxi.htm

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
Components And Dataflow of the OPERA Xchange Interface

For all interfaces that are considered OXI GENERIC interfaces, the external systems have several options for the communication.
The Interface Configuration

This can be accessed through the user front-end of OXI. Simply log in to OPERA and select the OXI button. This is permission based access.
Configuration of interfaces with their External System Name, Data Flow and XML Schema versions.
Setup Interface Defaults
Setup Conversion Tables
Setup Interface Parameters
Setup Profile Matching
Setup Communication Methods
Setup License Codes (for OXI interfaces)
Setup Automatic Transmission Schedule
Setup UDF ConfigurationThe Start and Stop Screen

This screen is used to:

Start and stop the OXI processors
View OXI the processors status
View OXI the processors last update time stampThe Message Status Screen

This screen is used to view the dataflow, message details, and to search message contents.
View XML messages in detail
View warnings and errors for messages in detail
Reprocess messages from and to OPERA
Extract the OPERA or External messages to a local directory for OPERA Support purposesOXI Components for Dataflow External System to OPERA

The OXI Download Processor
Reads the external system download queue and creates an entry in the temporary XML table

Performs data validation
Performs conversion for all activated conversion tables
Applies download defaults for unsuccessful conversion
Writes a record into the OPERA API structure and from there the API populates the OPERA tables with the recordOPERA Components for Dataflow External System to OPERA
Business Event Configuration

All OXI 2-way licenses automatically activate the external system and its business events. It is not necessary to have a separate business events license code.
To run the 2-way interface, the external system has to be activated and configured
The business events needed for upload have to be configured for the specific external system to create messagesBusiness Event Processor

Every time a transaction happens through user input or automatically, a business event is created in OPERA.
The business event processor transports the data from the business event Enqueue into the Outqueue.OXI Components for Dataflow OPERA to External System
OXI Processor

Reads the OPERA Outqueue and creates an entry in the temporary XML table from the business event.
Performs data validation
Performs conversion for all activated conversion tables
Applies upload defaults for unsuccessful conversion
See Also

OPERA Setup for the Interface
