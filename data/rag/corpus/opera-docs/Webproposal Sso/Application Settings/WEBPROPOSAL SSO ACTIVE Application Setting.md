# WEBPROPOSAL SSO ACTIVE Application Setting

**Topic**: Webproposal Sso
**Category**: Application Settings
**Source**: Webproposal Sso\Application Settings\WEBPROPOSAL SSO ACTIVE Application Setting.md
**Generated**: 2025-10-09T10:55:29.059Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Webproposal Sso

---

## Documentation Content

# WEBPROPOSAL SSO ACTIVE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/WEBPROPOSAL_SSO_ACTIVE_Application_Setting.htm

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
WEBPROPOSAL SSO ACTIVE Application Setting

Group.  Blocks

Type.  Parameter

Application. 

S&C

webProposal

Description. Determines whether the webProposal single signon (SSO) screen is active or not. When active (Y) and webProposal is selected from within OPERA (i.e. S&C>Business Management>Business Block>Options>webProposal), it is not necessary for the user to sign onto webProposal separately; webProposal launches automatically. This assumes that the user has an OPERA email address that is a valid webProposal user id. When this parameter is inactive (N) and the user selects webProposal from within OPERA, the webProposal signon screen will appear, requiring the user to log in. This parameter also affects other areas of webProposal, such as Archive, Active, and Site Manager.

Internal Name. WEB_PROPOSAL_SSO_ACTIVE

Property Determination.

Activation / Inactivation Rules. 

webProposal is available when a value has been configured for the OPERA S&C webProposal Menu URL Link from the Configuration>Setup>Menu URL Setup>Menu URL Links option.

Available Values.

Y - Active

N - Inactive

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

 

Affected Areas

Menus / Screens / Fields.

 - S&C>Configuration>Reservations>webProposal SiteManager

 - S&C>Business Management>webProposal>Active

 - S&C>Business Management>webProposal>Archived

 - S&C> Business Management>Business Block>Options>webProposal

Reports & Report Forms.

<none>

Permissions.

 

Other Areas.

<none>
