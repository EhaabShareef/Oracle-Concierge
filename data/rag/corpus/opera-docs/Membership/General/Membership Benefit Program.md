# Membership Benefit Program

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Benefit Program.md
**Generated**: 2025-10-09T10:55:21.762Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Benefit Program

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/mem_benefit_program.htm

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
Membership Benefit Program

In ORS/OCIS or in an integrated PMS/ORS environment, you can configure benefit codes that are associated with membership levels and assign them to members with a primary membership type. Once a benefit code is assigned to the member, he or she will automatically be upgraded to the level associated with the benefit code (unless the member already has a higher level assigned). The purpose of this feature is to allow users to enroll members into a benefit program unrelated to their usual membership enrollment.
Example
The member is enrolled into the GC membership program with Platinum level. The GC membership is marked as the primary membership type. A new benefit code is assigned to the member and has a Gold level associated with it. Once the benefit code is assigned, the member will automatically be upgraded to a Gold level.

Note:
This feature is only available in ORS/OCIS or in an integrated PMS/ORS environment (both products reside in the same database schema).
Benefit codes can only be assigned to members with a primary membership type.
If multiple benefit codes are assigned to one member, the highest-level benefit will be applied.
Tier level benefits will only apply if the level in the benefit is higher than the one already on the membership.

Use the Membership Benefit Program screen to configure benefit codes and add them to a primary membership type. The benefit codes you create here can later be assigned to members with a primary membership type. These benefit codes will be available in ORS/OCIS or in an integrated PMS/ORS environment.

Select Setup>System Configuration>Profile>Memberships>Types>Edit>Benefits to open the Membership Benefit Program screen.
Search Criteria

Benefit Code. Select the down arrow and choose a benefit code from the list of values.

Membership Level. Select the down arrow and choose a membership level from the list of values.

Benefits From. Select the calendar button and choose a begin date for the date range.

To. Select the calendar button and choose an end date for the date range.

Show Inactive. Select to only display inactive benefit codes in the search results.
Search Results Grid

Benefit Code. The benefit code.

Begin Date. The begin date.

End Date. The end date.

Membership Level. The membership level.

Description. The description for the benefit code.
Buttons

Delete. Select to delete a highlighted benefit code from the system. Only unassigned benefit codes can be deleted, meaning they are not currently assigned to a member.
Adding Membership Benefit Programs

Select the New button to add a new benefit code to the membership type or the Edit button to edit an existing one.

Benefit Code. (Read only when editing) Enter a code for the benefit. The names of benefit codes are unique for a membership type and cannot be reused for a different date range.

Membership Type. (Read only) The membership type will auto-populate into this field.

Description. Enter a description of the benefit.
Benefit

Min Membership Level. Select the down arrow and choose a membership level from the list of values. This will be the minimum membership level associated with the benefit. If the member is on a higher level when the benefit is assigned, no level upgrade will occur.

Inactive. Select to make the benefit code inactive in the system.

See Also

Membership Types Setup and Maintenance
