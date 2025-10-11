# User Activity Log (user activity log with GEN4.FMX)

**Topic**: User
**Category**: General
**Source**: User\General\User Activity Log (user_activity_log with GEN4.FMX).md
**Generated**: 2025-10-09T10:55:28.651Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: User

---

## Documentation Content

# User Activity Log (user_activity_log with GEN4.FMX)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/user_activity_log_help.htm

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
User Activity Log (user_activity_log with GEN4.FMX)

The User Activity Log report displays system activity that has been performed by chosen users and/or user groups. Records can be filtered by activity group and (if applicable) activity type. The date range for user activity reporting can be specified, or the default date range (the current business date) can be used. Various sort orders are available.

This report records and displays information regarding changes to the following areas:

Reservation - Print user activity log data related to reservations creation and reservations management.
Posting - Print user activity log data related to posting charges. End of Day posting activity as well as staff posting activity are covered.
Housekeeping - Print user activity log data related to Housekeeping.
Commission - Print user activity log data related to commissions configuration and processing.
Configuration - Print user activity log data related to configuration changes. These changes can include but are not limited to; changes to application settings and parameters, user and user group configuration, user and user group permissions, foreign currency codes, exchange codes, exchange rates, block occupancies synchronizations, and business event synchronizations. Plus the additions, deletions, and modifications pertaining to Authorizer configuration are displayed.
Employee - Print user activity log data related to changes made via the User Edit (EMPLOYEE) screen.
End of Day - Print user activity log data related to End of Day processing.
Accounts Receivable - Print user activity log data related to AR accounts. This includes any changes to the Account Setup.
Profiles - Print user activity log data related to all profile types (i.e. individual, company, travel agent, source, group, contact, vendor, or AR accounts).
Blocks - Print user activity log data related to business blocks.
Ownership - Available when the when the OPO_<version number> Opera Vacation Ownership (OVOS) license is active, print contract overrides, configuration changes, and posting changes made in OVOS.
Miscellaneous - Additional Activity Types that do not belong to other classifications.
Credit Cards - Print user activity log data related to credit card authorizations, settlements, credit card information entry and deletion, and other transactions. This includes offline settlements taking place for a reservation due to interface time out or when user performs the settlement of temporarily stored offline settlements via Cashiering > Credit cards > Settlement option, or when End of Day attempts to perform the settlement of temporarily stored offline settlements.
Note: If the GENERAL > MASK CREDIT CARD NUMBER application function is set to Y and the user has Credit Card Information View permission, the user activity log records each time such user accesses an OPERA screen that displays credit card information (i.e., credit card numbers and expiration dates) — which in these cases will be un-masked — regardless of whether any action was taken on the credit card information itself. These screens include the Reservation screen, the Payment screen, the Profile screen, the Group Rooming List, and others. Following is an example of the activity log details in this situation:

 

For credit card authorizations, the Action Description field specifies one of the following authorization initiation points for each authorization attempt:

Authorization at Check In - Front Desk > Arrivals > Check In.
Additional Authorizations - Reservations > Options > Credit Cards > Authorization > Additional Authorization.
Manual Authorization - Reservations > Options > Credit Cards > Authorization > Manual Authorization.
Batch Authorizations - Cashiering > Credit Cards > Authorization (Property Interfaces > Credit Card Interface > General Parameters > Active check box un-selected.)
Scheduled Authorizations - Background authorization (Property Interfaces > Credit Card Interface > General Parameters > Active check box-selected and interval defined.)
Authorization at Check Out - Cashiering > Billing > Checkout (Authorization proceeds if the guest balance exceeds the authorized amount.)
End of Day Authorizations - NACC_AUTH procedure requests authorization on checked in guest credit cards.
Auto Settlement Authorizations - Cashiering > Cashier Functions > Batch Folios > Auto Folio Settlement.
See User Activity Log for additional details.

Track It - Available when the GENERAL > TRACK IT application function is set to Y. Print user activity log data related to the Track It feature.
Courtesy Cards. Available when the MEMBERSHIPS > COURTESY CARD HANDLING application function is set to Y. Print User Activity Log data related to the Courtesy Cards feature.
Folio Delivery. View emailed folios for Reservations, Passerby, Post It, or AR Account from the time they were emailed to the guest from within OPERA.
Notes: If a folio is emailed for a reservation, a change record is added to the Reservation Change Log (Reservation screen Options menu > Changes). If a folio is emailed where there is no associated reservation, a change record is added to the Profile Change Log (Profile screen Options menu > Changes) e.g., for Passerby, AR folios and Post It folios.

For Post It folios, which can be emailed only from Folio History, the log is available only under the User Activity Log option (Miscellaneous > User Activity Log) since the Post It profile is hidden in OPERA.

The User Activity Log contains information such as NAME, ROOM, CONFIRMATION, WINDOW, FOLIO, INVOICE, AR ACCOUNT, BUSINESS DATE, TYPE, and FOLIO STATUS, as applicable.

If there is an error when emailing the folio, the error description is added to the User Activity Log Description.

Permissions - Print user activity log data related to user permission changes. The user making the permission change is shown in the User column. The user whose permissions were modified is shown following the colon (:) in the Description column (e.g., Permission AR_ADDRESS_NEW granted to User : JOE).
Service Requests - Available when the application function GENERAL > SERVICE REQUEST is active. View and print user activity log data related to Service Requests. In the Reservation and Profile Changes logs, these changes display under Update Reservation and Update Profile.Selection Criteria
Activity Date

From Date/To Date. Specify the date range for the user activity you want to report on. The default date range is the current business date.
Filters

Activity Group. Select the Activity Group that you want to report on.

Activity Type. Certain Activity Groups (e.g., Reservations, Profiles) require you to specify an Activity Type. Select the activity type to report on. If this field is not active, an Activity Type is not required.

Activity By. User by whom activity was performed. To report on a specific user or users, or members of a user group or user groups, select the users and/or user groups from the Users list.  Leave blank to search for data regardless of user.

Activity For. Available when Permissions is selected as the Activity Group field. User (or user group) for whom changes were made by the user identified in the Activity By field (or by any user if the Activity By field is left blank). Leave blank to report on data regardless of user/user group.

Text. Enter a partial or whole string to search for in the log’s Descriptions.

Sort Order. Select the sort order for the report: User, Date (the default), Time, Action Type, Description.

Other Options for Running User Activity Log Reports

In addition to being able to run the User Activity Log report from Miscellaneous > Reports menu option as described above, there are other places in OPERA where User Activity Log reports can be run.
By Selecting the Report Button from the User Activity Log Screen

The report will be run for the dates selected in the screen's search criteria. These dates will show as the From Date and To Date in the report filter.
By Selecting the Changes Option from Menu Options Screen.

Certain screens (such as Reservations and Profiles) offer the Changes button on their Options menus. Select this button to run the User Activity Log report related to the currently selected reservation, profile, etc. The From Date and To Date in the report filter will be blank because the report will be showing all activity related to the current reservation, profile, etc., regardless of date.
When Automatically Running the Report via Night Audit Reports or Shift Reports

The calculation of the From Date and To Date will be based on the business date being reported. For the night audit User Activity Log report, OPERA determines when the business date being reported was opened, down to the second, and when the business date was closed, down to the second. OPERA uses these dates/times to show all activities that happened while the business date was open.

For the shift report, OPERA will show all activities that happened from the start of the business date until the second the report was initiated.

In both cases, the report filter will show "Business Date" with the business date for which the report was run.
