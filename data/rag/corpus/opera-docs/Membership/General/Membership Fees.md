# Membership Fees

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Fees.md
**Generated**: 2025-10-09T10:55:21.783Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Fees

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_fees.htm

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
Membership Fees

For membership programs that require an annual fee, the Membership Fees feature allows you to track membership payments and link them to membership enrollments and renewals.

With this feature, you can do the following:

Create membership fee codes
Configure membership fees per membership level and link it to a membership fee code
Upgrade or renew a guest once the membership fee is paid (see Membership Loyalty)
View membership fee payment history (see Fee History)
Prerequisites

The Membership Fees feature is only available in ORS/OCIS when the following requirements are met:

Membership type is primary
Membership type that has the Fulfillment option selected under the Main tab of the Membership Types screen
Membership type has the Fee option selected under the Features tab of the Membership Types screen
See Membership Types Setup and Maintenance for more information on these options.
Membership Fee Codes

On the Membership Fee Codes screen, you will create membership codes that are used to configure the membership fees that are attached to the membership type and level. The codes that are configured here will be available for selection from the Fee Code LOV on the Membership Fees - New screen (see the "Membership Fees" heading below) and on the OPERA Card Management screen (see Membership Loyalty).

The Membership Fee Codes screen is opened by selecting the Fees button from the Membership Types Setup screen.

Fee Code. Choose a membership fee code to filter search results by the specific code.

Show Inactive. Select to only display inactive membership fee codes in the results grid.
Search Results Grid

Code. The membership fee codes are displayed under this column.

Description. The membership fee code descriptions are displayed under this column.
Adding or Editing Membership Fee Codes

Select the New button to create a new membership fee code for the membership level or Edit to make changes to an existing one.

Fee Code. Enter a name for the membership fee code.

Fee Label. Enter a label for the membership fee code. This label will be used to identify the code.

Description. Enter a description for the membership fee code.

Active. Select to make the membership fee code active.

Save. Select to save the membership fee code configuration and keep the screen open.

OK. Select to save the membership fee code configuration and close the screen.
Membership Fees

Membership Fees can be created for a membership level and attached to it. For example, membership type ABC might have a gold membership level. You can create a required membership fee for the gold level that will be collected from the member before upgrading to this level. Another fee could be created at the gold level for membership renewal.

From the Membership Fees screen, you will create membership fees to attach to the membership level. The Membership Fees screen is opened by selecting the Fees button from the Membership Level Details screen.

Fee Code. Choose a fee code to filter search results by the specific fee code.

Show Inactive. Select to only display inactive fee codes in the results grid.
Search Results Grid

Code. The fee codes are displayed under this column.

Description. The fee code descriptions are displayed under this column.

Default Fee. The fee code amount is displayed under this column.
Adding or Editing Membership Fees

Select the New button to create a new membership fee for the membership level or Edit to make changes to an existing one.

Membership Type. (Read-only) The membership type is displayed in this field.

Membership Level. (Read-only) The membership level is displayed in this field.

Fee Code. (Required. Read-only when editing) Select the down arrow and choose a fee code from the LOV. The fee codes are configured on the Membership Fee Codes screen (see the description above).

Fee Amount. (Required) Enter an amount for the required fee.

Description. (Read-only when editing. Auto-populates based on the fee code that is selected.) The description of the fee code. This description changes based on the fee code that is selected.

Active. Select to activate the membership fee.

Save. Select to save the membership fee configuration and keep the screen open.

OK. Select to save the membership fee configuration and close the screen.
Configuring Membership Fees

Set up the Membership Fee Code

Go to Setup > Configuration > Profile > Memberships > Types.
On the Membership Types screen, highlight the membership type to configure for membership fees and select Edit.
Under the Main tab of the Membership Types - Edit screen, select the Batch, Primary Y/N and Fulfillment options.
Note: The membership type must be primary (Primary Y/N selected) before membership fees can be configured.

Select the Features tab.
Under the Features tab, select the Fee, Tier, and Re-issue New Card check boxes and choose an enrollment rule from the Enrollment Match Rule LOV.
Note: The enrollment rules are configured from the Profile Auto Merge configuration screen (Setup > System Configuration > Profile > Profile Auto Merge Setup > Rules). In this step, you must select an enrollment rule that was configured for the individual profile type.

Select Save.
Select the Fee button.
Select New.
On the Membership Fee Codes - New screen, enter a name for the Fee Code, Fee Label and Description and select the Active check box.
Select OK.
Tip: To ensure the configured code was sent to all properties, select the Distribute button on the Membership Fee Codes screen.

Set up the Membership Fee

On the Membership Types - Edit screen, select the Levels button.
On the Membership Levels screen, highlight the membership level you want to attach a fee to and select Edit.
On the Membership Level Details screen, select the Fees button.
Select New.
On the Membership Fees - New screen, select the Fee Code down arrow and choose the fee code you configured in the "Set up the Membership Fee Code" procedure above.
In the Fee Amount field, enter an amount for the membership fee that will be charged.
Select OK.
Tip: To ensure the configured fee was sent to all properties, select the Distribute button on the Membership Fees screen.

Show Me

 Configuring Membership Fees

See Also

Fee History

Membership Levels

Membership Loyalty

Membership Types Setup and Maintenance
