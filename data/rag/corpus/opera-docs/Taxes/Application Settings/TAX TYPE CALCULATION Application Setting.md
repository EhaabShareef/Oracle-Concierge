# TAX TYPE CALCULATION Application Setting

**Topic**: Taxes
**Category**: Application Settings
**Source**: Taxes\Application Settings\TAX TYPE CALCULATION Application Setting.md
**Generated**: 2025-10-09T10:55:27.913Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Taxes

---

## Documentation Content

# TAX TYPE CALCULATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/tax_type_calculation_param.htm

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
TAX TYPE CALCULATION Application Setting

Group.  CASHIERING

Type.  Setting

Application.  PMS

Description.  Calculate Tax Types based on the Profile or the Reservation.

Internal Name. TAX_TYPE_CALCULATION

Property Determination. If the Tax Type Calculation setting is set to Profile, when a split transaction with generates is moved between windows, the generate for the moved portion of the transaction recalculates based on the tax type of the profile attached to the target window.

Activation / Inactivation Rules. 

<none>

Available Values.

RESERVATION

PROFILE

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Only shows if TAX TYPES = Y

When set to PROFILE, the TRANSFER GENERATED TAX parameter will be set to Y (Yes).

Affected Areas

Menus / Screens / Fields.

Cashiering>Billing>Split Transaction

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
