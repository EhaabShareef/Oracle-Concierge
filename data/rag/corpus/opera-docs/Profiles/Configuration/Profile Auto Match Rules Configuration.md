# Profile Auto Match Rules Configuration

**Topic**: Profiles
**Category**: Configuration
**Source**: Profiles\Configuration\Profile Auto Match Rules Configuration.md
**Generated**: 2025-10-09T10:55:24.389Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# Profile Auto Match Rules Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_auto_match_rules_configuration.htm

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
Profile Auto Match Rules Configuration

The Profile Auto Match Rules Configuration is accessed from Configuration>Profiles>Profile Auto Merge Setup>Rules when the user has been granted the Profile Config>Profile Automerge Configuration user permission and can be configured either as match rules for individual data fields or for data field combinations, where the weighing points will only apply if all components in that combination match.
Internal Match Criteria

Internal Match Criteria includes the profile elements that are checked for a primary match before the profiles are merged. These items are not configurable and are visible to the user on the Profile Auto Merge Rule Criterias screen. These are the base for every weighing point matching activity and if Internal Match Criteria fails, then no further weighing point match is attempted. Internal Match Criteria that are looked at before the Merge Rules include the following:

Profile Type

Value

INDIVIDUAL

CLIENT ID

 

CREDIT CARD

 

INTERNAL ID

 

LAST + FIRST + ADDRESS1

 

LAST + PHONE

 

MEMBERSHIP NO

 

PASSPORT

COMPANY

CREDIT CARD

 

INTERNAL ID

 

NAME + ADDRESS1

 

NAME + PHONE

 

NAME_CODE

GROUP

CREDIT CARD

 

INTERNAL ID

 

NAME + ADDRESS1

 

NAME + PHONE

 

NAME_CODE

SOURCE

CREDIT CARD

 

INTERNAL ID

 

NAME + ADDRESS1

 

NAME + PHONE

 

NAME_CODE

TRAVEL AGENT

CREDIT CARD

 

INTERNAL ID

 

NAME + ADDRESS1

 

NAME + PHONE

 

NAME_CODE

Note: As Address1 is a Primary Element of the Address collection, it includes the State, City, Country, and Zip elements within it.
Overview

Once the internal entry match is successful, the system will continue matching on the defined weighing points. The configuration of Profile Auto Match Rules and weighing points is based on the configured chains and/or properties. Each profile type can be configured separately in the merge rules. Merge Rules can be set as a combination of fields.

Note: When the Profiles>Chain Ownership application function is set to Y, each profile type will need to be configured for a rule as only one rule can be assigned to a specific chain and as such all profile types will need to be set up for the rule.
Profile Auto Match Rules Configuration Screen
Search Criteria

Rule Code. Select the down arrow to choose a specific Rule Code.

Profile Type. Select the down arrow to choose a specific Profile Type.
Search Results Grid

Rule Code. Configured Rule Code.

Profile Type. Profile Type that the Rule Code has been configured for.
Buttons

Details. Select to define the weighting points for profile matches based on the data field/combination of data fields.

See Profile Auto Merge Match Criteria for details.

See Profile Auto Merge Match Points Configuration for details.

See Profile Auto Merge Do Not Merge for details.

See Also

Profile Auto Merge Chain Configuration
Show Me

 Profile Automerge Setup
