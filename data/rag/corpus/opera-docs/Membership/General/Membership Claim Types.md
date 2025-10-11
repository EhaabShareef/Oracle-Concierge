# Membership Claim Types

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Claim Types.md
**Generated**: 2025-10-09T10:55:21.768Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Claim Types

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_claim_types_config.htm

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
Membership Claim Types

Membership claim types may be used to categorize claims for claim processing purposes (Memberships>Claims). For example, stay related claims could be assigned a STAY type. Claims related to renewals of lapsed memberships could be assigned a REINSTATE type, and so on. Which claim types you configure is entirely flexible.

To configure membership claim types, select Configuration>Profiles>Memberships>Claim Types. The Membership Claim Types screen appears.

The Membership Claim Types screen shows the following information.

Code. The membership claim type code.

Description. A short description of the claim type.

Seq. A sequence number that determines the position of this code in lists of values.

To delete a claim type, highlight your choice and select the Delete button. Claim types cannot be deleted if claims are linked to them.
Creating and Editing Claim Types

To create a new claim type, select the New button. To edit an existing class, highlight your choice on the Membership Claim Types screen and select the Edit button. The Membership Claim Types- New or the Membership Claim Types - Edit screen appears.

Provide the following information and select OK.

Code. The membership claim type code. Each code must be unique.

Description. A short description of the claim type. This description displays when searching for codes in the Claim Types list of values.

Display Seq. The display sequence number for this claim type in LOVs. If no sequence number is assigned, claims will display in alphabetical order following any claim types that have a display sequence number assigned.

See Also

About Memberships
Membership Type Configuration
