# Deleting an Account or Contact Profile

**Topic**: Deleting Account
**Category**: General
**Source**: Deleting Account\General\Deleting an Account or Contact Profile.md
**Generated**: 2025-10-09T10:55:18.096Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Deleting Account

---

## Documentation Content

# Deleting an Account or Contact Profile

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/delete_an_account.htm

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
Deleting an Account or Contact Profile

The only reason you would want to delete an account or contact is in the case of duplicate entries.

Note: Deleting an account or contact is not the same as inactivating an account or contact. First, when an account or contact is deleted, it will no longer be visible in OPERA.  When searching for an account or contact, there is an option to include inactive records in the search.  Second, in the table NAME that stores profile information internally, a column called INACTIVATE_DATE is populated when a profile is deleted, not inactivated. A column labeled ACTIVE_YN gets populated with N when the Active check box is un-selected.

If an account goes bankrupt or simply closes down you should make it Inactive. Do not delete the account or contact as this will also delete all historical data for this profile. You may find that only your supervisor has the rights to delete.

When deleting an account, you will be prompted if contacts, potentials or activities are linked to the account. If you select to proceed with the delete, the linked activities and potentials will also be deleted.  The contact will not be deleted, but the relationship to the account will be deleted.  If the account is linked to a business block, you will not be allowed to delete the account.

When deleting a contact, you will be prompted if activities are linked to the contact.  If you select to proceed with the delete, the linked activities will also be deleted. If the contact is linked to a business block, you will not be allowed to delete the contact.
Rules for Deleting an Account or Contact Profile

These are the instances where profiles will not be deleted. These rules apply for all profile types.

If the profile is attached to a business block.
If the profile has active routing instructions.
If the profile has a virtual number or numbers attached. (Virtual numbers are available when the OPP_VNS Virtual Numbers license code is active.)
If the profile has an AR number or numbers attached. (AR numbers are available when the OPP_AR Accounts Receivable license code is active.)
If the profile is attached to a future reservation.
If the profile is involved in any financial transactions (Debit, Credit, etc.).
If the profile is downloaded by a laptop user. (This rule only applies to systems that purchase the OPS LA20 Laptop Module add-on to the OPS <version number> Sales & Catering module.); deletion of the profile at the property will not be permitted until the profile is uploaded back into the database.Deleting an Account with Child Records Attached

When deleting an account that has child records attached (e.g., Contacts, Activities or Potentials), the following message prompt displays:

The X indicates what type of child records exist for the account. When Yes is selected, the Account, Activities, and Potentials will be deleted. If Contacts is marked, the relationship between the Account and Contact will be deleted, but not the Contact. Select Yes to proceed, No to cancel the deletion of this account, or Cancel to exit without applying any changes.

See Also

Profile Options
Account Profile
Inactivating an Account
