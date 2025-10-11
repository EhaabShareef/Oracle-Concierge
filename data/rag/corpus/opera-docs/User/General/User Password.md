# User Password

**Topic**: User
**Category**: General
**Source**: User\General\User Password.md
**Generated**: 2025-10-09T10:55:28.671Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: User

---

## Documentation Content

# User Password

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/user_password_app_user_password.htm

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
User Password

The Unlock button on the Users screen (Setup > User Configuration > Users) is available to those staff members who have the Setup Config > Employee Unlock permission. Select this button to display the User Password screen. This screen can be used to unlock accounts that have been automatically locked due to invalid login attempts and accounts that have been manually disabled. (Locked accounts are shown with a pink background on the Users screen.) You can also use this screen to set a new password for the user (for example, when the user has forgotten his password).

Note: Unlocking an OPERA supervisor account or the account of a user belonging to a user group that has supervisor rights can only be done by another user having supervisor rights.

The following fields are displayed. Enter your changes then select the OK button.

User. (View only) Login ID.

Login Name. (View only) User's name (last, first).

Password. To change the user's password, enter the new password in this field. For security, certain requirements must be met when choosing a password:

Minimum length: 12 characters.
Maximum length: 20 characters.
Required characters: Your password must include both mixed-case alphabetic and numeric characters.
Uniqueness: If you are changing your password, the new password cannot be the same as any of your last 4 passwords.
The password must be set using the Western character set only.
For security, asterisks are displayed in this field to represent the password.

Note: For security, when you change a user's password on the User Password screen, the user will be forced to change their password the next time they log in.

Confirm Password. Enter the new password again to confirm your choice. For security, asterisks are displayed in this field to represent the password.

Disabled Until. Date until which this user is prevented from logging in. You can enter any future date in this field. If no Disabled On date is entered, the account is disabled immediately. If a Disabled On date is entered, it must be earlier than the Disabled Until date. If the user's account is disabled, you can clear both the Disabled Until field and the Disabled On field to re-enable the account and allow the user to attempt to log in immediately. (Like all OPERA features, the ability to manage this feature is controlled by a user permission — Setup Config > Employee Unlock.)

Disabled On. Date when this user was (or is to be) prevented from logging in. To disable this user's ability to log in to OPERA, enter the current date (to disable log in immediately) or any future date (to disable log in on that future date) in this field. If a date is also entered in the Disable Until field, the date in the Disabled On field must be earlier than the Disabled Until date. If no Disabled Until date is entered, the user will be prevented from logging in until login is re-enabled. To re-enable the account and allow the user to again log in, clear the Disabled On field and the Disabled Until field. (Like all OPERA features, the ability to manage this feature is controlled by a user permission — Setup Config > Employee Unlock.)
Unlocking an Account that Has Been Automatically Locked

The Clear Lock button also appears if the user has been automatically locked out of OPERA due to wrong login entries. The word LOCKED also appears in red text.

By default, users are automatically locked out of OPERA (that is, prevented from logging in) after 6 invalid login attempts. (This number of invalid login attempts is specified by PCI security guidelines.)  In the automatic lock out scenario, the user is prevented from logging in until the number of minutes specified by the General > Default Time to Unlock Account application setting have passed. If a Default Time to Unlock Account has not been specified, the user cannot log in until an OPERA user with Setup Config > Employee Unlock permission uses the Clear Lock button on the User Password screen. To reach the User Password screen, highlight the locked account on the Users list screen and select the Unlock button. On the User Password screen, select Clear Lock, then OK.

Note: The Clear Lock button can also be used when a Default Time to Unlock has been specified, but you want to allow the user to log in before the designated time has elapsed.
