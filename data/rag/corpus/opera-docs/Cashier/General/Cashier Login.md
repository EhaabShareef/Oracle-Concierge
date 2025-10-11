# Cashier Login

**Topic**: Cashier
**Category**: General
**Source**: Cashier\General\Cashier Login.md
**Generated**: 2025-10-09T10:55:15.742Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Cashier

---

## Documentation Content

# Cashier Login

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/cashier_login_crlogin.htm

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
Cashier Login

The Cashier Login screen appears whenever you are about to begin using many of the OPERA Cashiering functions. When this screen appears, you must log in to the Cashiering module with a cashier ID and your user password.

Note: When accessing the Cashier Login from the Cashiering > Billing menu, the In House Guests Search screen will be displayed behind the login, but can't be accessed until the user has entered in their Cashier ID and Password.

Enter the following information and select the Login button.

Cashier ID. A cashier ID can be explicitly assigned to your user ID, or, if the Cashiering > Floating Cashier ID application parameter is set to Y and you do not have your own cashier ID, you may be allowed to choose a cashier ID for your use from a "pool" of available cashier IDs each time you log in to Cashiering.

If you have a cashier ID associated with your user ID, it appears by default in the Cashier ID field. You cannot change the cashier ID that is shown. If the Cashiering > Floating Cashier ID application parameter is set to N (this is the default) for your property, you must have a cashier ID associated with your user ID (this is accomplished from the Edit Users screen) in order to use the Cashiering functions. (Contact your system administrator if you do not have a cashier ID.)
If the Cashiering > Floating Cashier ID application parameter is set to Y and you do not have a cashier ID associated with your user ID, you can choose a cashier ID for your use.  See Cashier Setup for details.
Password. Enter your OPERA login password. As you type, asterisks appear in order to ensure the privacy of the password.
Bypass Cashier Login

Note: Cashiering > Bypass Cashier Login and Cashiering > Floating Cashier ID are mutually exclusive. Only one of these parameters can be active at a time.

The Cashiering > Bypass Cashier Login application parameter can be used to speed access to Cashiering functions for users having a cashier ID associated with their user ID. If the Cashiering > Bypass Cashier Login application parameter is set to Y, and if you have previously logged in to Cashiering and the Cashier is still open, the Cashier Login screen does not appear when subsequently accessing Cashiering functions (for example, when selecting the Billing button from the Reservation screen Options menu, when applying deposit payments, when checking a guest in, or when selecting Cashiering > Billing from the OPERA menu bar options).  If Bypass Cashier Login is set to N (the default), you are prompted for a Cashier Login each time a Cashiering function is accessed.

During end of day processing, you are prompted whether you wish to close open cashiers at the property. If you respond Yes, or if the End of Day > Auto Close Cashiers and Cashiering > Bypass Cashier Login application parameters are set to Y, any open cashiers are closed during end of day processing. Users will need to re-login to Cashiering to use the Cashier functions following end-of-day processing, even if the same cashier ID is going to be used.

Note: When the Cashier ID or Floating Cashier ID that is being by the user is not open, then a message prompt is displayed asking the user if they want to open the Cashier. This message prompt can be hidden with the Popup Blockers functionality. See Popup Blockers for details.

See Also

Cashier Setup
Close Cashier
