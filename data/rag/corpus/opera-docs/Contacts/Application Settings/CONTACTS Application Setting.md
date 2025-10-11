# CONTACTS Application Setting

**Topic**: Contacts
**Category**: Application Settings
**Source**: Contacts\Application Settings\CONTACTS Application Setting.md
**Generated**: 2025-10-09T10:55:17.064Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Contacts

---

## Documentation Content

# CONTACTS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/contacts_param.htm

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
CONTACTS Application Setting

Group.  Profiles

Type.  Function

Application.  PMS
                     ORS (Global)

Description. Activate Contact functionality in PMS and ORS. You can create profiles designated as official "contacts" for an account and link those profiles to the account's profile. The Contact profile is a starting point for accessing comprehensive information about the people you do business with. The Contact screen provides a window on Sales information and statistics, relationships, preferences, negotiated rates, and other details relevant to the client. The Contact screen also lets you set up and manage Activities related to the Contact, and create and edit Business Blocks for the Contact. The Contact can be associated with an Account. A Contact who is not associated with an account is referred to as an Individual.

Property Determination. In PMS and ORS, Contact functionality is only available if this application function is active. If inactive, this application function hides the Contact functionality in PMS and ORS. Contact functionality in S&C and SFA is always available, no matter if this application function is active or inactive.

Activation / Inactivation Rules. 

Cannot inactivate function if contact profiles exist.  They must be deleted ("Inactive" is not adequate).

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

RESERVATION CONTACT will not show if function = N

Affected Areas

Menus / Screens / Fields.

Profiles

 

Reservations>Update Reservations

 

Reservations>Options>Agent/Company

 

Reservations>Blocks>Business Block Search

 

Reservations>Blocks>Business Block Header

 

Configuration>Profiles>Relationship Types

Reports & Report Forms.

Profile Production Statistics (profileproductivitystat with STA2.FMX)

Permissions.

SC_CON_ADD

SC_CON_DELETE

SC_CON_EDIT

SC_CON_PRINT

SC_CON_VIEWï¿½PARAM=RESERVATION_CONTACT

Other Areas.

<none>
