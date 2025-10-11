# ADVANCED AUTHORIZATION RULES Application Setting

**Topic**: Advanced
**Category**: Application Settings
**Source**: Advanced\Application Settings\ADVANCED AUTHORIZATION RULES Application Setting.md
**Generated**: 2025-10-09T10:55:13.901Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Advanced

---

## Documentation Content

# ADVANCED AUTHORIZATION RULES Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/advanced_authorization_rules_param.htm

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
ADVANCED AUTHORIZATION RULES Application Setting

Group.  IFC

Type.  Parameter

Application. PMS
                    ORS (Global)

Description. The ability to define authorization rules based on Room Type, Room Class, Rate Code, Rate Category, Reservation Type and Source Code or a combination of the same.

Property Determination.  Based on the value selected, users will either be taken into the generic authorization rule screen or the advanced authorization rule screen where authorization rules can be defined with Room Types, Room Classes, Rate Codes, Rate Categories, Reservation Types and Source Codes. When the parameter is Y, properties can apply different authorization rules based on the Room Types, Room Classes, Rate Codes, Rate Categories, Reservation Types and/or Source Codes associated with a particular reservation. If one of the reservation item specifications does not match the reservation, a default authorization rule will apply.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Property Interfaces>Credit Card Interface>Authorization Rules

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

The first time users enter the Advanced Authorization Rules screen, the Res Type column will have the word Property defined to indicate that there is a default authorization rule for the property.
