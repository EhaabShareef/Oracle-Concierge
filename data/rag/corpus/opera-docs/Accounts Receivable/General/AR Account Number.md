# AR Account Number

**Topic**: Accounts Receivable
**Category**: General
**Source**: Accounts Receivable\General\AR Account Number.md
**Generated**: 2025-10-09T10:55:13.453Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Accounts Receivable

---

## Documentation Content

# AR Account Number

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/araccountno_profilear.htm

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
AR Account Number

The AR Accounts screen appears when you select the down arrow from the AR Number field on the Profile screen Stats & Info tab or the AR Accounts lamp on the AR Addresses screen, and elsewhere in OPERA. If this screen is called from the Payment screen, then only the accounts that belong to the current property will be displayed. But if called from the Profile Stats & Info Tab > Information Tab, then all of the accounts will be displayed.

This screen shows the accounts that have been set up for the current profile.

Property. Available when the OPP_MHOT Multi-Property add-on license is active. Select the down arrow to choose a property from the list. Only those properties to which the logged-in user has property access and permissions will be displayed. If an AR Account for the profile exists for the selected property, then it will be displayed. But if an AR Account does not exist for the selected property, then nothing will be displayed in the grid. By selecting the New button, an AR Account can be created for the property that has been selected in this field.

All Properties. Available when the OPP_MHOT Multi-Property add-on license is active, select the check box to display all of the AR Accounts for the profile that exist for all of the properties in the multi-property environment.
AR Accounts Grid

Property. Property where the AR number is used. When the OPP_MHOT Multi-Property add-on license is active and the All Properties check box is selected, then multiple properties can be displayed in this column.

Account No. AR account number. If the AR > ACCOUNT NUMBER MANDATORY application parameter is set to N at the property, and no AR number has been assigned, this field is blank.

Contact. The name of the AR account contact that is used for AR purposes only (for example, for statements and reminder letters).

Address. By default, these fields are populated with the primary address from the profile associated with this account. The address is used for AR purposes only (for example, for statements and reminder letters). If more than one address exists for the Account, then they can be viewed by selecting Edit and then the Address button on the Setup Account screen (see Addresses for details).

City. The city portion of the AR account address specified on the Setup Account screen.

Primary. An X is displayed if this is the primary AR account. A profile can have multiple AR accounts at the same property. One AR account can be designated as the primary account for each property. The primary AR account will be used as a "default," for example, when the profile has multiple AR accounts and an AR account is listed in screen displays or in a report.

Owner. When the OPO_<version number> OPERA Vacation Ownership license code is active and the AR Account Number screen is called from the Profiles Stat & Info Tab > Information Tab, the Owner column is displayed. A Y is displayed in the column if the AR Account is the owner. This column is not displayed when the AR Accounts screen is accessed from AR > Account Maintenance > Options > Account Setup > Addresses > AR Accounts Lamp.
Buttons

OK. When the AR Accounts screen is called from the Payment screen, the OK button is displayed. Select the OK button to choose the particular AR Account that is highlighted. This button is not displayed when the AR Accounts screen is accessed from AR > Account Maintenance > Options > Account Setup > Addresses > AR Accounts Lamp.

Delete. Available only for properties when the CASHIERING > ACCOUNTS RECEIVABLES application function is not active (i.e., where a third-party AR application is being used). When the OPERA Accounts Receivables application function is active, the AR account can only be deleted through AR account maintenance (AR > Account Maintenance) and only when the account has a non-zero balance and the Permanent Account check box is not selected on the Setup Account screen. The Delete button is available only for a supervisor or a user that belongs to the Supervisor group (not available for all users, not based on a certain permission).

New. Select to create a new AR account for the profile. This button is not displayed when the AR Accounts screen is accessed from AR > Account Maintenance > Options > Account Setup > Addresses > AR Accounts Lamp.

Edit. Highlight an entry and select this button to view or modify information for an existing AR Account. This button is not displayed when the AR Accounts screen is accessed from AR > Account Maintenance > Options > Account Setup > Addresses > AR Accounts Lamp.

See Also

Profile Screen
Stats & Info Tab
AR Account Maintenance
