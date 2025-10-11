# ITEM INVENTORY POOL Application Setting

**Topic**: Item Inventory
**Category**: Application Settings
**Source**: Item Inventory\Application Settings\ITEM INVENTORY POOL Application Setting.md
**Generated**: 2025-10-09T10:55:21.049Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Item Inventory

---

## Documentation Content

# ITEM INVENTORY POOL Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/item_inventory_pool_param.htm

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
ITEM INVENTORY POOL Application Setting

Group.  Reservations

Type.  Parameter

Application.  PMS

                     ORS

Description.  Activate the item inventory pool functionality which enables items to be sold with a maximum pool ceiling quantity.

Internal Name. ITEM_INVENTORY_POOL

Property Determination. Activating this parameter gives a property the ability to sell inventory items that have a single defined daily quantity but share the same inventory maximum quantity. When an Item is sold that has been associated to an Item Pool, the Pools availability is affected.

Activation / Inactivation Rules. 

<none>

Available Values.

Y-Yes

N-No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Only available when the Reservations > Item Inventory application function is set to Y.

 

The Reservations > Sell Control Items application parameter must be set to Y.

Affected Areas

Menus / Screens / Fields.

F5 > Item Inventory

Configuration > Reservations > Item Inventory

Reports & Report Forms.

Inventory_forecast

Cf_iteminventory

Permissions.

<none>

Other Areas.

<none>
