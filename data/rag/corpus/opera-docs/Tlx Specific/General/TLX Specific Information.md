# TLX Specific Information

**Topic**: Tlx Specific
**Category**: General
**Source**: Tlx Specific\General\TLX Specific Information.md
**Generated**: 2025-10-09T10:55:28.007Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Tlx Specific

---

## Documentation Content

# TLX Specific Information

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/tlx_specific_information.htm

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
TLX Specific Information

Options and Restrictions for Reservations from External System to OPERA

All reservations from TLX have carry a property code and the External System's confirmation number.
Multi leg reservations will not be supported in this interface.
Share reservations will not be supported in this interface.
Reservations created in external system can be modified or canceled in OPERA.
Waitlist reservations will be accepted in OPERA.
Rate discounts will be accepted in OPERA.
Day-use reservations will be accepted in OPERA.
If the external system sends a change for a reservation that is canceled in OPERA, this change will be rejected.
If the external system sends a change for a reservation that is no-showed in OPERA, this change will be rejected.
Once checked in, the reservation can no longer be changed by the external system unless the hotel explicitly chooses to apply the OXI parameter to allow changes to checked-in reservations apart from dates and room type.
Accompanying guests will be accepted
OXI Parameters can be Applied to Manipulate the Data from TLX

OXI Parameters are accessed through OXI's Interface Configuration>Interface Parameters.

OXI Group Parameters that can be considered:

OXI_GENERIC
OXI_PROFILE
OXI_RESERVATIONS
For more information regarding application of Parameters, see topics via hyperlinks above.
Multiple Room Reservations from TLX

Following business rules will apply to multiple room reservations:

The External System can send a multi-room reservation in one message.
If more than one name is linked to the reservation, the names will create separate profiles in OPERA.
OXI will not split the reservations automatically.OXI Defaults can be Applied to Substitute Data if Needed by TLX

OXI Defaults are accessed through OXI's Inteface Configuration>Interface Defaults.

OXI Defaults that can be considered for TLX:

Reservations
Profiles
Block
Others
For more information regarding application of Defaults, see topics via hyperlinks above.
