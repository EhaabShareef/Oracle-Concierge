# ALLOW BLOCK TO OVERBOOK HOUSE

**Topic**: Allow
**Category**: General
**Source**: Allow\General\ALLOW BLOCK TO OVERBOOK HOUSE.md
**Generated**: 2025-10-09T10:55:14.121Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW BLOCK TO OVERBOOK HOUSE

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/32061.htm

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
ALLOW BLOCK TO OVERBOOK HOUSE

Group.  OEDS

Type.  Parameter

Application.

PMS

S&C

ORS

Description. When this parameter is active, an additional check box labeled Web Overbooking is visible on the Business Block and Quick Business Block screens. Selecting that box allows the block to override availability and overbook the House if there is block availability. The system decrements the block and adds it to the pickup counts. The override is recorded in the Change Log.

Internal Name. ALLOW_BLOCK_TO_OVERBOOK_HOUSE

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

N - Inactive

Y - Active

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Business Block>Rooms Tab>Web Overbooking check box

Quick Business Block>Rooms Tab>Web Overbooking check box

Reports & Report Forms.

<none>

Permissions.

BLOCKS>BLOCK NEW

BLOCKS>BLOCK EDIT

Notes.

This functionality only applies to channel interfaces of the type WEB. It does not apply to ADS, ODS, or GDS interfaces. It does not apply to reservations coming through OXI interfaces.
The Web Overbooking value is not copied as part of the Copy Block functionality.
Selecting or unselecting the Web Overbooking check box only affects subsequent transactions, not past transactions nor current reservations.
If this parameter becomes inactive (N), the values for the Web Overbooking field in the Business Block are not reset automatically.
Sites using this functionality need to carefully monitor availability.
