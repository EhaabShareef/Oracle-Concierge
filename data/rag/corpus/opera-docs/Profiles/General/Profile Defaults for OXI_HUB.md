# Profile Defaults for OXI HUB

**Topic**: Profiles
**Category**: General
**Source**: Profiles\General\Profile Defaults for OXI_HUB.md
**Generated**: 2025-10-09T10:55:24.451Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Defaults for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/defaults_prof_property_for_oxi_hub.htm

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
Profile Defaults for OXI_HUB

This default page is the profile default page. The OPERA values can be chosen by selecting the  button seen alongside the text entry field. A list of configured OPERA values for this item displays. The external system values have to be inserted in a free- format style, but need to be valid for the external system to accept the record. Be aware of case sensitivity when filling in values in the external system column for the defaults.

Global Defaults are recognizable as RED text entries. When you are in a property-specific default level the defaults will be standard BLACK text entries.

Global defaults should apply to all properties linked to this interface. It is recommended to set global defaults and validate afterwards whether all defaults apply to all properties, or whether property-specific defaults are needed.

Important! For non-MICROS interfaces, profiles will only come as part of a reservation message. Prior to this change, when a reservation message was processed, the profile data in the message was processed using OXI related profile code, not an OXIHUB profile related code. With this change, the profile data in a reservation message will be processed using only an OXIHUB profile code.
Property Default Profile Screen

You can find out if you are in global mode by checking the toolbar on top of the screen – it should read Global Defaults for the Interface OXI-OPERA. Further, global default values are shown in RED.

Example: Screen of Profiles defaults property level with OXI-V6.

Recommended Default Settings:

TA Commission Code. Select a default for commission codes when Travel Agent profiles are transmitted and you would like to apply a default commission code to new TA profiles.

TA/Company Owner. This is no longer mandatory but depending on the OPERA function OWNER. If this function is flagged, a profile owner must be set in order to update an account profile in OPERA. Select the sales associate or owner for a profile from the external system. Ownership by sales associates, as pertains to groups and conferences, will then be default populated when a new Company or Travel Agent profile is sent.

Note: ALL is not available in OXI as a selection for the default profile owner or block owner for properties that are not in the same chain as the supervisor. In ASP mode, the default owner is set per property via the General>Default Owner application setting. (This setting is available in ASP mode only.) The Block Owner/Profile Owner LOV has the same selections as the Default Owner LOV for the OPERA property. The default owner is used for all profiles/blocks without an owner code, or for externally created records.  When receiving records from an external system and no default owner is configured in OXI or in OPERA, the records will be created without an owner in OPERA.
Selection of Member Number that will show in Profile and Reservation

Note:  this can be left blank for interfaces OXI-V6, OXI-V7, OXI-OPERA, and OXI-CLS.

For any other interface, you can select a high priority member type or determine that the member number that made the profile match will be shown on top of the guest profile memberships and the reservation memberships screen. These columns are mutually exclusive but you can also leave both columns blank if you don’t have a preference for the member number to show.

High Priority Member Type. Select a member type from a list of OPERA values. If a membership record with this member type exists for the profile, or is created during profile download, the member number linked to this member type will be inserted as the first record in the OPERA memberships table. It will be visible on top of the reservation screen and as first record in the profile memberships.

Match Member Number. Check this option if you want to give priority to the profile matching member number rather than a specific member type. During download the profile-matching module attempts to find an existing OPERA profile to merge the incoming data with. If the match can be made based on a member number that is linked to an existing profile, this member number will be visible on top of the reservation screen and as first record in the profile memberships.
Buttons

Refer to the section, Global Reservation Defaults, for details.

See Also

Defaults Relationships
