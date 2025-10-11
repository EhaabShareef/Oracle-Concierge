# LOGIN TIMEOUT Application Setting

**Topic**: Login Timeout
**Category**: Application Settings
**Source**: Login Timeout\Application Settings\LOGIN TIMEOUT Application Setting.md
**Generated**: 2025-10-09T10:55:21.374Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Login Timeout

---

## Documentation Content

# LOGIN TIMEOUT Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/login_timeout_param.htm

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
LOGIN TIMEOUT Application Setting

Group.  GENERAL

Type. Parameter

Application. PMS

                S&C

                ORS

Description. When enabled (Y), OPERA Login will timeout after the last session is closed for all OPERA sessions. This timeout is determined by the session timeout value set in web.xml. The default value is 15 minutes. For this scenario, ensure that the 'Recycle Classloader' is not checked in the Jinitiator Console Window for each client workstation.

When not enabled (N), OPERA Login Timeout is only enforced for the initial Login into the OPERA Login screen and will not timeout after the last session is closed.

Internal Name. LOGIN_TIMEOUT

Property Determination. When logging into the OperaLogin page and just sitting there at some point there will be a Timeout which is defined in web.xml (e.g., Apache timeout) - the symptom is when clicking a Module after the timeout occurred you will get a dark little box in the available sessions.

However, the Apache timeout is no longer enforced once the user has gone into one of the Modules (e.g., PMS, SC, etc.) and then exited the Module (e.g., being back again at the OperaLogin page).

However - this is not to be confused with the Session Timeout in OPERA which will automatically disconnect all sessions and the user is forced to log back in.

This parameter enforces the Login Timeout configured in web.xml once all OPERA sessions have been closed. Without enabling this parameter the Login Timeout is only enforced for the initial Login into OperaLogin page.

When enabling this parameter - the "Recycle Classloader" checkbox should be unchecked in the Jinitiator Control Panel for each client workstation.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

 

Other Application Settings.

 

Affected Areas

Menus / Screens / Fields.

OPERA Login Screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
