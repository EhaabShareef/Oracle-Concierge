# PACKAGE ALLOWANCE LINKING Application Setting

**Topic**: Packages
**Category**: Application Settings
**Source**: Packages\Application Settings\PACKAGE ALLOWANCE LINKING Application Setting.md
**Generated**: 2025-10-09T10:55:23.667Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Packages

---

## Documentation Content

# PACKAGE ALLOWANCE LINKING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/package_allowance_linking_param.htm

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
PACKAGE ALLOWANCE LINKING Application Setting

Group.  CASHIERING

Type. Parameter

Application. PMS

Description. Allow Linking of Package Allowance with other Rooms

Internal Name. PACKAGE_ALLOWANCE_LINKING

Property Determination. When the parameter is active, you can make use of package allowance linking. Package allowance linking enables multiple rooms to mutually consume the value of the allowances attached to the participating reservations. The rooms in a linked allowance relationship are known as the "source" room and the "target" room. The source room makes its allowance available to the target room. Whether or not the source room can draw on the allowances of the target room (and/or the allowances of any other source rooms linked to the target room) depends on your response to a prompt that appears when the link is created: "Use other allowances on target room?" Your answer to this prompt determines whether the link is "one-way" or "two-way":

If you reply Yes, the source room contributes its allowances to the linked allowance "pool" and is able to draw from the allowances of the target room and/or any other source rooms linked to the target room.
If you reply No, the source room contributes its allowances to the linked allowance "pool," but will be restricted from drawing from the allowances of the target room and/or any other source rooms linked to the target room.
The former arrangement might involve a family staying at a property. The parents have one room with a breakfast allowance (we can call the parents' room the target), and the children are staying in a separate room (the source) with a breakfast allowance. The total value of the two allowances will be shared by the parents and the children.

The latter arrangement might be used for a PM room for a business block. The PM room, the target, serves to pool the allowances of the group (the sources) which will then consume the total value of their combined allowances.

Activation / Inactivation Rules. 

<none>

Available Values.

<none>

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
