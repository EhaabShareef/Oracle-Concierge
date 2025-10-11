# RESERVATION DISCOUNTS Application Setting

**Topic**: Reservations
**Category**: Application Settings
**Source**: Reservations\Application Settings\RESERVATION DISCOUNTS Application Setting.md
**Generated**: 2025-10-09T10:55:25.674Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# RESERVATION DISCOUNTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_discounts_param.htm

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
RESERVATION DISCOUNTS Application Setting

Group.  Reservations

Type.  Function

Application.  PMS, ORS, S&C

Description.  Activates Reservation Discounts functionality.

Internal Name. RESERVATION_DISCOUNTS

Property Determination. This function must be active in order to activate Reservation Discounts functionality. See Affected Areas for additional details.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - Yes

N - No (default)

May not be changed from Y to N if discounts have been applied to active reservations.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

When this function is set to N:
1. The Discount field on the Reservation screen is  hidden.
2. Discount Amt., Discount % hidden on Daily Details screen.
3. Configuration>Reservations >Codes>Discount Reasons menu option is hidden.
4. Discount check box on the Rate Code Setup header screen (Configuration>Rate Management> Rate Classifications>Rate Codes) hidden.

Reports & Report Forms.

cf_discountreasons
giratecheck (Discount Reasons filter)
giratevariance (Discount Information filter)

Permissions.

Reservations>Reservation Discount

Other Areas.

<none>
