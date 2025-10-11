# Synchronize SC Data Mart Utility

**Topic**: Synchronize
**Category**: General
**Source**: Synchronize\General\Synchronize SC Data Mart Utility.md
**Generated**: 2025-10-09T10:55:27.798Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Synchronize

---

## Documentation Content

# Synchronize SC Data Mart Utility

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/synchronize_sc_data_mart_utility.htm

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
Synchronize SC Data Mart Utility

The Utilities>Synchronize Utilities>Synchronize SC Data Mart utility, allows the user to sync Booking Production, Rooms Snapshot and Catering revenue data between their respective tables. The Utility gives the option of synchronizing by Block ID or Arrival period.

Note: When OPERA PMS is present with S&C, synchronization is called during Night Audit to copy all new records from one table to its corresponding data mart table. When OPERA PMS is not present, the application setting Blocks>SC Background Processes Start Time determines at what time this process will run.
Module to Synchronize

Booking Production. Automatically selected by default, the Booking Production selection will synchronize the booking production from the ALLOTMENT_CHANGES table to the DM_ALLOTMENT_CHANGES table based on the start/end criteria or the Block ID and copy this data.

Rooms Snapshot. The Rooms Snapshot option will synchronize rooms data from the BOOKING_STATUS_CHANGES table to the DM_ROOMS_SNAPSHOT table based on the start/end criteria or the Block ID.

Catering Revenue. The Catering Revenue option will synchronize the catering revenue data from the GEM_EVENT_REVENUE table to the DM_CATERING_REVENUE table based on the start/end criteria or the Block ID selected.

Catering Production. The Catering Production option will synchronize the Catering Production data from the EVENT$CHANGES table to the DM_CATERING_PRODUCTION table based on the start/end criteria or Block ID selected.

Catering Snapshot. The Catering Snapshot option will synchronize catering data from the BLOCK_CATERING_SNAPSHOT table to the DM_CATERING_SNAPSHOT table based on the start/end criteria or the Block ID entered.

Note: When the hotel's default catering currency is not equal to the hotel's base currency, the catering currency from the events is run through a conversion during the synchronization process. This conversion can occur on the catering revenue, catering production and/or the catering snapshot synchronization as warranted.
Start Criteria/End Criteria

Arrival Date From/To. When the Arrival Date option is selected, all records of every booking with an arrival date between the start and end criteria will be synchronized.

Block ID. When the Block ID option is selected, all records for that business block will be synchronized; for example, from the ALLOTMENT_CHANGES table to the DM_ALLOTMENT_CHANGES table.
Tables and Views Affected by the Synchronization

Table

Data Mart Table

ALLOTMENT_CHANGES

DM_ALLOTMENT_CHANGES

BOOKING_STATUS_CHANGES

DM_ROOMS_SNAPSHOT

GEM_EVENT_REVENUE

DM_CATERING_REVENUE

EVENT$CHANGES

DM_CATERING_PRODUCTION

BLOCK_CATERING_SNAPSHOT

DM_CATERING_SNAPSHOT
