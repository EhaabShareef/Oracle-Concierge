# ALLOW BOOK PRIOR CC EXPIRY DATE Application Setting

**Topic**: Allow
**Category**: Application Settings
**Source**: Allow\Application Settings\ALLOW BOOK PRIOR CC EXPIRY DATE Application Setting.md
**Generated**: 2025-10-09T10:55:14.057Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Allow

---

## Documentation Content

# ALLOW BOOK PRIOR CC EXPIRY DATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/allow_book_prior_cc_expiry_date_param.htm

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
ALLOW BOOK PRIOR CC EXPIRY DATE Application Setting

Group.  OWS

Type. Parameter

Application. PMS

                     ORS

Description.  This parameter determines whether or not to allow bookings to made via OWS if the CC EXPIRY DATE is prior to the booking arrival date. If active, then bookings can be made. If not active, then bookings will not be made.

Property Determination.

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

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

If the parameter value is changed from Y to N or N to Y, oap reservation service needs to be restarted. If the parameter value is set to Y and CC expiry date is passed before the guest’s arrival date, no error messages will be returned.
