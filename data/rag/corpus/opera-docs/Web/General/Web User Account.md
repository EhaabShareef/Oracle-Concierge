# Web User Account

**Topic**: Web
**Category**: General
**Source**: Web\General\Web User Account.md
**Generated**: 2025-10-09T10:55:29.036Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Web

---

## Documentation Content

# Web User Account

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/web_user_account_for_membership_enrollment.htm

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
Web User Account
Prerequisites

This feature is only available when the Auto Member Enrollment check box is selected under the More tab on the Membership Type Setup New/Edit screen.
In PMS, this feature is available when there is an active OPR<version number>ORS license and the points for the membership type are centrally managed.
The Profiles > Parameters > Multiple Web Login Domains application parameter must be set to Y.
The OPW_version number_OWS license must be active.
When a guest is enrolled in a membership program, the Web User Account Details screen will automatically open to allow a web user account to be created for the new membership. Use the Web User Account Details screen to create a web user account for the membership by entering the account details. Most of the account details will be auto-populated with information from the Membership Type.
Web User Account Details

Web Login. The login name for the new web user. This field will be auto-populated with the card number for the membership.

Lock Account. Select to lock the new account.

Comments. Enter comments for the new web user account. This will be displayed for the user on the Web User Accounts grid.
Read Only fields

The following fields are read-only and information for these fields will be displayed after the web user is created.

Last Login. The date of the last login for the web user.

Last Pass Chg. The date of the last password change for the web user.

Acct Locked. Indicates if the account has been locked.

Inactive Date. The date when the web user account was locked and therefore made inactive.

Created By. The user who created the web user account.

On. The date when the web user account was created.

Updated By. The user who last updated the web user account.

On. The date when the web user account was last updated.
Web User Accounts Screen

This screen opens after a new web user account has been saved. Use this screen to edit an existing web user account or to create a new one.

Login Name. The web user's login name.

Comments. Comment text for the web user account is displayed under this column.

Activate. Select to activate the web user account and send an email to the user with instructions on how to activate the account. The OEDS > GUEST LOGIN SESSION TIMEOUT application setting can be used to set the amount of time the user is allocated to activate the account once email is received.

New. Select to open the Web User Account Details screen and create a new web user account.

Edit. Select to edit a web user account that is highlighted in the grid.

Delete. Select to delete a web user account that is highlighted in the grid.
Process Membership Letter Screen

If both auto web enrollment and an enrollment letter are configured under the Membership Types Setup screen's More tab, the Process Membership Letter screen will open after the Web User Accounts form is closed. Use the Process Membership Letter screen to select how the membership welcome letter will be sent to the new member.

Note: The Process Membership Letter feature is independent of auto web enrollment being enabled. As long as an enrollment letter is configured under the Membership Types Setup screen's More tab, the Process Membership Letter screen will open after creating a new membership for a profile.

See Also

Membership Types Setup
