# EXCLUDE RATE FROM AUTH BASED ON ROUTING Application Setting

**Topic**: Exclude Rate
**Category**: Application Settings
**Source**: Exclude Rate\Application Settings\EXCLUDE RATE FROM AUTH BASED ON ROUTING Application Setting.md
**Generated**: 2025-10-09T10:55:19.128Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Exclude Rate

---

## Documentation Content

# EXCLUDE RATE FROM AUTH BASED ON ROUTING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/exclude_rate_from_auth_based_on_routing_param.htm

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
EXCLUDE RATE FROM AUTH BASED ON ROUTING Application Setting

Group.  Reservations

Type.  Parameter

Application. PMS

Description. Exclude Rate from authorization if the source payee name in routing instructions is not the same as the target and the transaction code for the accommodation exists in the routing instruction code. Also when OPP_GCA license code is on and the Comp routing is being set up to an Authorizer with the accommodation transaction code for window 101 through 108, the rate would be excluded from the authorization amount.

Internal Name. EXCLUDE_RATE_FROM_AUTH_BASED_ON_ROUTING

Property Determination. When this parameter is set to Y, Authorization Rule 7 and Rule 8 are not available for user with authorization rule schedules.

Activation / Inactivation Rules. 

ROUTING application function must be active to see this parameter.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Reservations>Update Reservations>Options>Credit Cards>Authorization Rules>7 and 8 not visible when Parameter is N

 

Configuration>Setup>Property Interfaces>Credit Card Interface>Authorization Rules

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
