# OXI Component Suite Configuration

**Topic**: OPERA Xchange Interface
**Category**: Configuration
**Source**: OPERA Xchange Interface\Configuration\OXI Component Suite Configuration.md
**Generated**: 2025-10-09T10:55:23.001Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI Component Suite Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxicomponentsuiteconfiguration.htm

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
OXI Component Suite Configuration

OXI Component Suite configuration requires the use of the OXI TRACE WARNING parameter (OXI_RESERVATIONS>TRACE_ROOM_ASSIGNMENT) when reservations are sent to OPERA from the external system. This parameter controls the generation of traces for reservations sent from the external system, contingent upon the value of the AUTO ASSIGN parameter (YES or NO). The configuration options for OXI TRACE WARNING will behave as explained in the following sections.
Trace Room Assignment Parameter Values:

TRACE_ROOM_ASSIGNMENT = NO ROOM

Traces are added to the room when it is not able to be blocked.  The trace remains unresolved and the lamp is displayed.
No traces are added when room is able to be assigned.
TRACE_ROOM_ASSIGNMENT = ALWAYS

Traces are added to the reservation when the room is auto blocked.  The trace is marked as resolved right away, so no lamp will appear on the reservation.
Traces are added to the room when it is not able to be blocked.  The trace remains unresolved and the lamp is displayed.
TRACE_ROOM_ASSIGNMENT = NEVER

Traces are not added to the reservationExamples

Auto Assign Parameter = YES / OXI Trace Parameter = ALWAYS

When a composite reservation is sent from MARSHA and created in OPERA, a room number is assigned, according to room number sequence associated with the composite room number in configuration at the time the reservation is created in OPERA and a trace generated indicating that the room number was successfully assigned.

Auto Assign Parameter = YES / OXI Trace Parameter = NO ROOM

When a composite reservation is sent from MARSHA and created in OPERA, a room number cannot be assigned and a trace is created to the user defined department with the trace date equaling the business date that the reservation was made for and indicating that the room number could not be assigned.

Auto Assign Parameter = YES / OXI Trace Parameter = NEVER

When a composite reservation is sent from MARSHA and created in OPERA the reservation is created with a room number, if available, and no trace is generated.
