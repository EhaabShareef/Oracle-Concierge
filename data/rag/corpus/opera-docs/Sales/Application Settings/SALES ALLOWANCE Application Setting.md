# SALES ALLOWANCE Application Setting

**Topic**: Sales
**Category**: Application Settings
**Source**: Sales\Application Settings\SALES ALLOWANCE Application Setting.md
**Generated**: 2025-10-09T10:55:26.753Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Sales

---

## Documentation Content

# SALES ALLOWANCE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sales_allowance_active_param.htm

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
SALES ALLOWANCE Application Setting

Group.  BLOCKS

Type.  Function

Application. 

S&C

PMS

SFA

Description.  Activate Sales Allowance Functionality

Internal Name. SALES_ALLOWANCE_ACTIVE

Property Determination. Do you want to use the Sales Allowance which allows the hotel to define a limit to the number of group rooms that can be booked per day? The allowance given will be evaluated whenever group bookings are made and a warning is issued whenever the amount of deduct-inventory group rooms exceeds the Sales Allowance limit for that date.

Activation / Inactivation Rules. 

The SALES ALLOWANCE function will be visible when the full S&C (OPS_<version number> Opera Sales & Catering License by Number of Rooms / OPC_<version number> Opera Sales & Catering License by Concurrent Users) or S&C Limited Service (OPL_<version number> Opera Sales & Catering License by Number of Rooms  / OPM_<version number> Opera Sales & Catering License by Number of Concurrent Users) is active.

 

Or PMS / PMS XPRESS (When the OPE_<version number> Opera PMS Limited Service (XPRESS) license is active and when either SFA is active in the same schema or when the OPX_SFA license is active)

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Blocks>Block Origin for Sales Allowance

Affected Areas

Menus / Screens / Fields.

Configuration>Reservation>Sales Allowance

Reservations>Blocks>Business Block>Group Room Control

Reservations>Blocks>Business Block>Transient Availability>Room Grid

(S&C) Business Management>Inquiry> Availability Inquiry Results screen

Reports & Report Forms.

rep_rooms

GRC

Permissions.

OVERBOOK GENERIC SALES ALLOWANCE

OVERBOOK RESTRICTED SALES ALLOWANCE

RECALCULATE SALES ALLOWANCE

SALES ALLOWANCE

Other Areas.

<none>
