# PROFILE DISCOUNTS PRIORITY Application Setting

**Topic**: Profiles
**Category**: Application Settings
**Source**: Profiles\Application Settings\PROFILE DISCOUNTS PRIORITY Application Setting.md
**Generated**: 2025-10-09T10:55:24.362Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Profiles

---

## Documentation Content

# PROFILE DISCOUNTS PRIORITY Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/profile_discounts_priority_param.htm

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
PROFILE DISCOUNTS PRIORITY Application Setting

Group.  PROFILES

Type.  Setting

Application.

PMS

ORS

S&C

Description. Allows the user to select the priority when applying profile discounts when multiple eligible profiles exist on the reservation.

Internal Name. PROFILE_DISCOUNTS_PRIORITY

Property Determination.

Activation / Inactivation Rules. 

<none>

Available Values.

Select a priority from the list of parameter values. The following values can be selected:

Profile Type (COMPANY, TRAVEL, INDIVIDUAL, GROUP, CONTACT)
Lowest
Note: When Profile Type is selected and more than one profile type is eligible for a discount on the reservation (i.e., Individual has one discount, Travel Agent has another), the hierarchy of profile preference for the discount will be as follows:

Company
Travel Agent
Individual
Group
Contact
When Lowest is selected, the lowest-level profile type attached to the reservation will have its discount attached to the reservation.

 

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Only available when the Profiles>Parameter>Profile Discounts application parameter is set to Y.

Affected Areas

Menus / Screens / Fields.

Reservation Screen

Setup>Configuration>Rate Management>Rate Classifications>Rate Codes>Edit>Negotiated>Edit>Discount>Profile Discounts

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
