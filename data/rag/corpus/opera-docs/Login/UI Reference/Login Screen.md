# Login Screen

**Topic**: Login
**Category**: UI Reference
**Source**: Login\UI Reference\Login Screen.md
**Generated**: 2025-10-09T10:55:21.366Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Login

---

## Documentation Content

# Login Screen

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/login_screen.htm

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
Login Screen

The OPERA Login screen provides access to the main user operations menu for the OPERA application. The Login screen appears on the OPERA splash screen with available fields depending on your system configuration, i.e. if you have access to multiple properties, schemas, or domains, and if defaults are applied.

Provide the following information and select the Login button to log in to OPERA.

Username. Enter your user name as assigned by your system administrator.

Password. Enter your password. Your password must be entered before access to OPERA is permitted. As you enter your password, asterisks appear in this field to prevent anyone from seeing what you type. (If you have a problem, check your Caps Lock key. Upper and lower case matter.)

Schema. If your system is configured with more than one schema, select the LOV to choose the desired schema.

Domain. This field is always visible, but is relevant for users who access OPERA using a Domain Account through Lightweight Directory Access Protocol (LDAP).

If no LDAP Domain is configured for the user, then the OPERA User default remains in this field.
When you have access to multiple domains, you may log in two different ways:
You may log in with your full username and domain (i.e., jhall16@ldap.company.com) in the Username field. In this case, leave the default domain name of OPERA User selected and you will access the appropriate domain as entered in the Username field.
You may log in with your regular OPERA username and select the domain from the Domain LOV. Domains available are listed after the OPERA User default name.
The domain used in the Domain field to log into OPERA (either OPERA User or domain name) for this session will be stored as a Cookie and appear as the default domain for next log in.

For more detailed information on domain configuration and sign-on, refer to LDAP Integration.

CRO/Property.

CRO - This option is available when the ORS license is active and if a default CRO has not been set for your User ID (see Edit Users for details). Select the down arrow to choose the central reservations office to log in to.
If a default CRO has been set for your User ID, you will simply login to your default CRO without a CRO LOV option.

Note: When the General>ORS CM (hidden) application parameter is set to Y, a GENERIC CRO can only be logged into by clicking on the ORS button on the OPERA Main Menu screen. See Single Sign On Screen for details.

Property - When the OPP_MHOT Multi-property add-on license is active in PMS and Sales and Catering, the supervisor user may select the down arrow to choose the property for log in.
Language. When the General>Login Language function is set to Y, this field displays allowing you to login to OPERA using the language of your choice. Select the down arrow to choose from the drop down list of values. Your default login language is set on your Edit Users screen.
Changing Your Password

For effective security, you should change your password often. OPERA may, in fact, enforce a password change under certain conditions:

When you login to OPERA for the first time as a new user.
When your password expires (by default, a password is good for 90 days).
If your password was changed by the system administrator for any reason (for example, if you forgot your password), the next time you log in you are forced to change your password.
Maintaining the confidentiality of your password is important. You should never give your password to another person and you should not write it down where someone else may see it.

You can change your password at any other time by selecting Miscellaneous>Change Password from the OPERA menu bar options. See Change Password for details.
If You Get Locked Out

There is a limit of 6 invalid login attempts allowed. After 6 invalid attempts, you are locked out of the system.

Depending on how your system is configured, a lockout is handled as follows:

If the General>Default Time To Unlock Account application setting specifies a number of minutes, you will be allowed to retry logging in after that amount of time has elapsed. The lockout message will tell you if you can attempt login after a timeout has passed; for example: "John Smith is now locked out. Please retry after 2 minutes or contact your system administrator." Your system administrator can unlock your account immediately if you prefer not to wait the timeout period.
If the General>Default Time To Unlock Account application setting is blank, there is no timeout and retry allowed. You must contact your system administrator to unlock your account. A message such as the following appears: "John Smith is now locked out. Please contact your system administrator."
If your account has been disabled for some reason other than invalid login attempts, a message such as "This account had been disabled." appears when you try to log in. Contact your system administrator to re-enable your account so that you can log in.
Session Timeout

The General>Application Parameter>Login Timeout setting determines if OPERA Login will timeout after the last session is closed for all OPERA sessions. Or, it determines if the OPERA Login Timeout will only be enforced for the initial Login into the OPERA Login screen and will not timeout after the last session closes. For more information, see General>Application Parameter>Login Timeout.

See Also

Change Password
Edit Users
