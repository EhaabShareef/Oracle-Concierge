# OXI MESSAGES Parameters for OXI

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI_MESSAGES Parameters for OXI.md
**Generated**: 2025-10-09T10:55:23.234Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI_MESSAGES Parameters for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_messages_parameters_for_oxi.htm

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
OXI_MESSAGES Parameters for OXI

To access OXI_MESSAGES parameters, go to OXI > Interface Configuration > Interface Parameters.

Buttons

Copy. This feature is only available when a user is assigned the OXI_PARAMETERS permission for the affected property. This function allows you to copy parameters and settings to other properties in a Centrally Hosted environment.

Parameter Name

Parameter Value

Direction of transmission which parameter applies.

Parameter Description

Recommended Setting

MAX SIZE BLOCKS

512

->Direction:

512KB is the recommended value for Blocks. Messages that exceed this size limitation (in KB) will be entered in the database, but not processed and need to be reviewed for course of action.

We recommend the default setting to be left as displayed.

MAX SIZE PROFILES

200

->Direction:

200KB is the recommended value for Profiles. Messages that exceed this size limitation (in KB) will be entered in the database, but not processed and need to be reviewed for course of action.

We recommend the default setting to be left as displayed.

MAX SIZE RATES

512

->Direction:

512KB is the recommended value for Rates. Messages that exceed this size limitation (in KB) will be entered in the database, but not processed and need to be reviewed for course of action.

We recommend the default setting to be left as displayed.

MAX SIZE RESERVATIONS

200

->Direction:

200KB is the recommended value for Reservations. Messages that exceed this size limitation (in KB) will be entered in the database, but not processed and need to be reviewed for course of action.

We recommend the default setting to be left as displayed.

See Also

OXI_BLOCKS
OXI_GENERIC
OXI_PROFILES
OXI_RATES
OXI_RESERVATIONS
