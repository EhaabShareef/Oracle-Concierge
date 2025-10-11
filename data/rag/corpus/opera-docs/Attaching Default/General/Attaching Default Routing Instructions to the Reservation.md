# Attaching Default Routing Instructions to the Reservation

**Topic**: Attaching Default
**Category**: General
**Source**: Attaching Default\General\Attaching Default Routing Instructions to the Reservation.md
**Generated**: 2025-10-09T10:55:14.379Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Attaching Default

---

## Documentation Content

# Attaching Default Routing Instructions to the Reservation

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/attaching_default_routing_instructions_to_reservation.htm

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
Attaching Default Routing Instructions to the Reservation

When creating a new reservation or when editing an existing reservation, you can attach default routing instructions to the reservation. Depending on the features of the reservation, default routing instructions may be available from the following sources:

Rate Code - Rate codes may have routing instructions associated with a specific profile type (via the Routing Instructions and Profile Type fields on the Rate Code screen More tab). If a profile of that type is attached to the reservation, you can assign the routing instruction to the reservation.
Company, Contact, Agent, Source Profile - If the company, contact, agent, or source associated with the reservation has a routing instruction attached to their profile (via the Routing Instructions field on the Profile screen More Fields tab), you can assign the routing instruction to the reservation. When a Company, Travel Agent, or Source profile with default routing is added/removed from a reservation, this message appears: Please verify existing routing instructions.
Routing instructions from only one of these sources can be associated with the reservation at a time. The Default Routing screen prompts you to select the routing type whose routing instructions will apply to the reservation.

Note: Routing instructions will not copy to a new reservation if the existing routing instruction is assigned to a checked out, no show, canceled, or waitlisted room reservation.

Use this screen to choose the routing instructions to associate with the reservation and select the OK button. This screen shows the following information:

X. An X in this column indicates that the routing type has been selected to be attached to the reservation. Only one routing type can be associated with the reservation at a time. The routing instructions for that routing type will be applied to the reservation.

Auto. A Y in this field indicates that the routing instruction is configured to auto-populate to the reservation when the associated company, agent, contact, or source profile is attached to the reservation.

If the RESERVATIONS > AUTO POPULATION OF ROUTING INSTRUCTIONS application parameter is set to Y, you can automatically attach default routing instructions to a reservation having a company, agent, source, or billing contact profile attached. (This option is usually used when the reservation is received via an OPERA interface such as the OPERA Web Services.) When the parameter is active, an Auto Populate check box is available for screen painting on the Profile screen More Fields tab. If this check box is selected, the routing instructions set up for the company, agent, source, or contact will auto-populate to the Default Routing screen when that profile is attached to the reservation.

Where multiple profile routing instructions auto-populate to the reservation, one routing type will be selected by default (an X is automatically placed in the X column) based on the following hierarchy:  

Check the RATE CODE has a profile type to be automatically attached to the reservation. If there is then, use this as the routing instruction on the reservation. If none then...
Check if there is an automatic routing instruction attached the SOURCE profile. If there is then, use this as the routing instruction on the reservation. If none then...
Check if there is an automatic routing instruction attached the AGENT profile. If there is then, use this as the routing instruction on the reservation. If none then...
Check if there is an automatic routing instruction attached the COMPANY profile. If there is then, use this as the routing instruction on the reservation. If none then...
Check if there is an automatic routing instruction attached the CONTACT profile. If none then the final check is...
Check if there is a routing instruction on the promotion codes.
You can change the default. If the Auto Population of Routing Instructions application parameter is set to N and there are multiple profiles with routing instructions associated with the reservation, the highlight will be placed on the routing type that would be the default based on the hierarchy; however, it is up to you to mark the routing type whose routing instructions you want to attach to the reservation.

Type. Profile type.

Name. Name of the company, agent, source, or contact with whose profile the routing instructions are associated.

Instructions. The transaction codes and/or routing codes that are covered by this routing instruction.

Auto. (Available when the RESERVATIONS > AUTO POPULATION OF ROUTING INSTRUCTIONS application parameter is set to Y. See above Note.) A Y or an N in this column indicates whether the Auto Populate check box is selected on the Profile screen More Fields tab for this profile.

See Routing Transactions for additional details.

See Also

Reservation Screen
Routing Transactions
