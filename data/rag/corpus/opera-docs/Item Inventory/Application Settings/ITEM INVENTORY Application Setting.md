# ITEM INVENTORY Application Setting

**Topic**: Item Inventory
**Category**: Application Settings
**Source**: Item Inventory\Application Settings\ITEM INVENTORY Application Setting.md
**Generated**: 2025-10-09T10:55:21.048Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item Inventory

---

## Documentation Content

# ITEM INVENTORY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/item_inventory_param.htm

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
ITEM INVENTORY Application Setting

Group.  RESERVATIONS

Type.  Function

Application.  PMS
                     ORS

Description.  Activate Item Inventory Functionality

Internal Name. ITEM_INVENTORY

Property Determination. The Item Inventory feature enables inventory items to be associated to both reservations and blocks, and at the same time to provide a simple forecast and analysis screen of the items defined. Items can include any equipment, products, supplies, or services that can be rented or sold to guests, or to catering customers as part of a catered function. Items can range from extra beds and cribs to irons, bicycles, flipcharts, and bartenders. Once items are defined they can then be attached separately to a reservation, attached to a block, or alternatively, attached to a package code.

Activation / Inactivation Rules. 

When the Reservations>ALLOW INVENTORY ITEMS OUTSIDE OF STAY DATES application parameter is set to Y, this application function cannot be set to N.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

F5 > Rate Query

F5 > Item Inventory

Configuration > Reservations > Item Inventory

Configuration > Rate Management > Package Codes

Configuration>Reservations>Room Classifications>Room Types

Reservation Details

Reports & Report Forms.

cf_iteminventory

inventory_forecast

res_detail

Permissions.

ITEMS

Other Areas.

<none>
