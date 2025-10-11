# Update Membership Types

**Topic**: Update
**Category**: General
**Source**: Update\General\Update Membership Types.md
**Generated**: 2025-10-09T10:55:28.505Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Update

---

## Documentation Content

# Update Membership Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/update_membership_types.htm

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
Update Membership Types

At times, it may be necessary to replace one membership type with another membership type. For example, this might be the case if one membership type is being phased out and is being replaced by a new membership type. When changing membership types you can also select the specific membership level you want to change, as well as specifying the membership level to be assigned to members of the new membership type. (For example, you can change Silver level members of membership type AA to VIP level members of membership type DL.)

To change one membership type to another membership type select Utilities>Update Membership Types. Changes made using this utility will apply to membership information stored as part of the profile data and to membership information associated with current and future reservations. (For a list of affected database tables, see Tables Updated by the Update Membership Types Utility, below.)

Note: This utility cannot be used to create new membership types or membership levels. Membership types and membership levels involved in the update must be configured prior to running this utility.

When you select Utilities>Update Membership Types, the Update Membership Information screen appears.

You can change from one membership type to another membership type (e.g., AA to DL), with the following changes to membership level information.

If a membership level is specified for the From Member Type, only memberships of the specified level will be changed to the To Member Type.
If a membership level is not specified for the From Member Type, all members, regardless of level, will be changed to the To Member Type.
If a membership level is specified for the To Member Type, the specified level will be applied to the members when the membership type is changed.
If a membership level is not specified for the To Member Type, no membership level will be applied to the members when the membership type is changed.
Note: You cannot use this utility to change membership levels within a membership type (e.g., From Member Type AA/From Member Level Gold  To Member Type AA/To Member Level Silver).
Updating Membership Types

To update membership types, provide the following information and select the OK button. A message will confirm that the changes have been made.

From Member Type. Select the down arrow to choose the membership type to be targeted by the update.

From Member Level. Select the down arrow to choose the membership level to be targeted by the update. (All levels of the From Member Type are affected if this field is left blank.)

To Member Type. Select the down arrow to choose the membership type to be assigned in place of the From Member Type.

To Member Level. Select the down arrow to choose the membership level to be assigned to memberships targeted by this update. (No membership level is assigned if this field is left blank.)
Tables Updated by the Update Membership Types Utility

Table

Description

RESERVATION MEMBERSHIPS

Memberships attached to reservations.

MEMBERSHIPS

Membership information for each profile.

MEMBERSHIP TRANSACTIONS

Membership transactions that are eligible for points accumulation.

MEMBERSHIP POINTS

Rules of point accumulation for different membership types.

MEMBERSHIP AWARDS

Awards available for each membership type.

MEMBERSHIP AWARD RATES

Rate codes available for each award.

MEMBERSHIP AWARD PRODUCTS

Package elements defined for awards.

MEMBERSHIP ISSUED AWARDS

Awards issued.

MEMBERSHIP POINTS ACCRUED

Membership rules as to how points are awarded.
