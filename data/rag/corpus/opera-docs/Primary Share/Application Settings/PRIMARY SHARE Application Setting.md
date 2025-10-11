# PRIMARY SHARE Application Setting

**Topic**: Primary Share
**Category**: Application Settings
**Source**: Primary Share\Application Settings\PRIMARY SHARE Application Setting.md
**Generated**: 2025-10-09T10:55:24.244Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Primary Share

---

## Documentation Content

# PRIMARY SHARE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/primary_share_param.htm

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
PRIMARY SHARE Application Setting

Group.  RESERVATIONS

Type.  Parameter

Application.  PMS

                     ORS (Global)

Description.  Ability to indicate one reservation as the primary share. This will not allow the user to make any reservation changes or postings to the 'non-primary' share guests.

Internal Name. PRIMARY_SHARE

Property Determination. When guests are sharing, automatic and manual posting transactions for the sharing guests can be maintained on separate Billing screens. Separate folios can be generated for the sharers. Optionally, a "perfect share" can be set up whereby charges for all sharers are automatically routed to one of the sharers who is designated as the "primary" sharer. You cannot set up a perfect share once any of the sharing guests have checked in. When the primary sharer checks out, the other sharers are automatically checked out.

Activation / Inactivation Rules. 

If value is changed from Y to N, the user will be asked to remove any reservations that have previously been marked as Primary.

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

If country mode = IT, value will automatically be Y

Affected Areas

Menus / Screens / Fields.

Reservations>Options>Shares>Primary column, Primary button.

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

Unable to checkout a share reservation if the primary share is still checked in.

 

Unable to check in a share reservation. Primary must be checked in first.
