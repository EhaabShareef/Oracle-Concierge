# CHAIN OWNERSHIP Application Setting

**Topic**: Chain Ownership
**Category**: Application Settings
**Source**: Chain Ownership\Application Settings\CHAIN OWNERSHIP Application Setting.md
**Generated**: 2025-10-09T10:55:15.979Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Chain Ownership

---

## Documentation Content

# CHAIN OWNERSHIP Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/chain_ownership_param.htm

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
CHAIN OWNERSHIP Application Setting

Group.  PROFILES

Type. Function

Application. ORS (Global)

                  SFA

Description. Activate Ownership of profiles by chain code. After activating this parameter, run utility "Synchronize Chains" under Utilities->Profile. This is a one time process that synchronizes the Chain Code on the existing profiles in OPERA.

Internal Name. CHAIN_OWNERSHIP

Property Determination. By activating this application function, profiles attached to reservations that are booked through multiple chain brands from one Central Reservation System, cannot be shared between the chain brands. Profiles will need to be created for each specific chain brand.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application function is automatically set to Y when the hidden Profiles>ORS CM application parameter is set to Y.

Affected Areas

Menus / Screens / Fields.

ORS>Configuration>Property>Chain Setup

ORS>Configuration>Property>CRO Configuration

SFA>Configuration>Property>Chain Setup

SFA>Configuration>Property Details>Edit>Property Configuration - Edit>Options

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

When the GENERIC CRO, CHAIN OWNERSHIP and CRO PROPERTY LINK  parameters are active and OEDS is configured to initialize with a Generic CRO, profile management will be prohibited in the OWS Name, Membership and Security web services. An error response will be returned for these web services when requests are made.
