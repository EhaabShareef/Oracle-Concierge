# OPERA GDS (Global Distribution Systems) Interface

**Topic**: Opera
**Category**: Data Exchange
**Source**: Opera\Data Exchange\OPERA GDS (Global Distribution Systems) Interface.md
**Generated**: 2025-10-09T10:55:22.761Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Opera

---

## Documentation Content

# OPERA GDS (Global Distribution Systems) Interface

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/21400.htm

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
OPERA GDS (Global Distribution Systems) Interface

The OPERA GDS interface provides a reliable, seamless connectivity between OPERA and the switching company so that travel agents have 24-hour access, seven days a week, to a hotel's rates, availability, and inventory through a GDS channel. A Global Distribution System (GDS) is a type of distribution channel primarily used by the travel industry to make reservations for hotel rooms, airline flights, and car rentals.

The four available GDSs are:

Sabre
Galileo
Amadeus
WorldSpan
"Channels" are the global name encompassing the four GDSs, Alternate Distribution Systems (ADSs), and Other Distribution Systems (GDSs). Through OPERA Channel Management, hotels can sell its inventory through travel agencies and Web sites all over the world.

Note: In the event of a database outage, GDS services do not require restarting and will automatically reconnect to the database once the database becomes available. During the period of time when the database is not available, external systems will receive the following message: SYSTEM ERROR. During a database outage, log files will display the following database outage indicator and reconnect: "Unable to establish database connection."

The following concepts and procedures are associated with the OPERA GDS (Global Distribution Systems) Interface:

Interface Installation Items for OEDS Installations
OEDS Configuration Editor Settings for a GDS
Sabre Custom Offers Setup
