# LDAP Integration

**Topic**: Ldap Integration
**Category**: Data Exchange
**Source**: Ldap Integration\Data Exchange\LDAP Integration.md
**Generated**: 2025-10-09T10:55:21.208Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Ldap Integration

---

## Documentation Content

# LDAP Integration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ldap_integration.htm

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
LDAP Integration

At times, particularly in large chains, many users need access to OPERA even though they do not work in the same hotel. For example, if certain employees need access to the OPERA PMS at each of a chain's 125 hotels, this means that a user account needs to be set up for these employees in each of the 125 hotels. It also requires maintaining these accounts and inactivate accounts when users leave the company. LDAP Integration offers a solution for setting up access to many users. With LDAP, user accounts are maintained in one place only, using the IT infrastructure in Microsoft Active Directory (Lightweight Directory Access Protocol or LDAP). This integration enables efficient maintenance of user accounts from one central location and enables login to OPERA without having to manually configure individual accounts in OPERA.

LDAP users are hidden to users who are not a member of the OPERA Supervisor group and do not have Edit User screens (EMPLOYEE screen). All activities performed by LDAP users in OPERA are recorded in the User Activity Log with the LDAP user's Username.

The OPERA LDAP Integration feature uses an Oracle Wallet password to secure communications between LDAP and the Oracle database. This password is automatically set when OPERA is installed or upgraded and is stored in encrypted form in the OPERA database. If your database administrator wants to change the Oracle Wallet password for any reason, you need to also change the General > Default Wallet Password application setting to match the new Oracle Wallet password or the OPERA LDAP feature becomes inoperable. The General > Default Wallet Password application setting display is masked for security.
LDAP Configuration

Integrating OPERA with LDAP requires configuration in OPERA and setup in Active Directory.
OPERA Configuration - Systems Setup

To prepare for LDAP integration, trusted external LDAP directories must be set up in OPERA. One LDAP configuration must be set up for each Active Directory that is used to access OPERA. To begin, select Configuration > Setup > LDAP Configuration. The LDAP System screen appears.

To create a new LDAP system configuration, select the New button. To edit an existing system, highlight your choice and select Edit.

LDAP System. Enter a new or change an existing LDAP system name to connect to the domain. The system uses what is entered here for connecting to the domain when users log on (i.e. jjones@ldap.micros.com), unless the LDAP Domain field (see below) has a name entered. The LDAP System name can be a name longer than 40 characters or shorter and does not need to be the fully qualified domain name. For example, the fully qualified domain name of LDAP.MICROS.COM can be shortened to another name (i.e., MDB). When changed, users who already were configured with the previous LDAP System name (i.e., LDAP.MICROS.COM) automatically have their logon name changed to the newly shortened name (i.e., jjones@micros).

Note: When changing the LDAP System name, the Application Server needs to be restarted to populate the correct values on the Default Domain in the OPERA Login page. When the LDAP System name is updated, the user name is also updated in Miscellaneous > Reports Scheduler.

Description. Enter a description for the LDAP system.

LDAP Domain. If this field is empty, the name entered in the LDAP System field is used for logon and connection to the domain. If this field has a name entered (either a full qualified domain name or a short version), it overwrites the LDAP System name and be used for connection to the domain.

Server URL. Enter the SSO URL for the LDAP Host (e.g., https://ldap.micros.com:636). Authentication of users against external LDAP can use secure communications (SSL). Https:// in the External SSO URL is recognized for SSL communications. (You can also provide this information using the LDAP Test screen described below. If you enter this information on the LDAP Test screen, it automatically copies to this field when you select OK from the LDAP Test screen.)

To provide failover to a backup server in case one server does not respond, you can enter additional server URLs in this field, separated by commas. Active Directory loops through the list of servers until one responds.

Domain Components. Enter a comma separated list of the domain components for the LDAP SSO URL (e.g., dc=ldap, dc=micros, dc=com). (You can also set this information up using the LDAP Test screen described below. If you enter this information on the LDAP Test screen, it automatically copies to this field when you select OK from the LDAP Test screen.)

User. Low level LDAP user (LDAP user with minimal privileges) to be used for login to Active Directory by the LDAP Cleanup Utility. This hint appears: This user should have read only permissions in the active directory and should not be an OPERA user.

Note: The LDAP System code and the domain portion of the user name must match. The following warning appears if there is a mismatch: LDAP System <system_code> and user domain <user_domain> must match. Please change the LDAP System to <user_domain>.

Password. Password to be used by the LDAP user.

Display Seq. Enter a number that determines the position of this LDAP system in LOV lists.

Show Password Expiration Warning. Select this check box to display this warning to the user at OPERA login: Active Directory password will expire in X days. Please change your password in Active Directory. X is the number of days that remain until the user's password expires. This message appears at login starting 5 days prior to the password expiration date and reappears at login until the password is changed or the password expires.

Active. Select the Active check box to activate the LDAP system.
Testing the LDAP Connection

To test the connection to the LDAP server, select the Test button. The LDAP Test screen appears.

Server URL. Enter the SSO URL for the LDAP Host (e.g., https://ldap.micros.com:636). Authentication of users against external LDAP can use secure communications (SSL). Https:// in the External SSO URL is recognized for SSL communications.

Domain Components. Enter a comma separated list of the domain components for the External SSO URL (e.g., dc=ldap, dc=micros, dc=com).

User and Password. Enter a username and password of any user having access to the Active Directory.

When you select the Test button the results of the connection attempt are displayed in the Log/Response grid. Once the connection test is successful, you can select the OK button to copy the Server URL and Domain Components information back to the LDAP System screen to complete the LDAP System setup.

Select the Export button to export the test results as a text file (named ldap.txt) that is  stored in your OPERA export directory (e.g., micros\opera\export\schema_name\property\).
OPERA Configuration - User Group Setup

Next, set up the user groups and their associated permissions to be granted to users who access OPERA via LDAP integration. (See User Groups for details on using this feature.) Here are some hints for efficiently creating user groups and assigning permissions for multiple properties.
Create User Groups and Assign Permissions

Select Setup > User Configuration > User Groups to access the User Groups screen. Select the New button to create a user group to which LDAP users are attached. Remember that the Group Name assigned here must match the name of the Role created in Microsoft Active Directory. (You can create as many LDAP user groups as you need.)

Note: When working in multi-property OPERA environments (e.g., in ASP hosted environments, when the OPP_MHOT Multi-property PMS add on license is active, or when the OPR_<version_number> ORS license code is active), user group names can be duplicated in different chains.

There are two levels of user groups that can be configured in LDAP:

Permissions user groups
Property access user groups
Note: Property access user groups are only required when users are working in an environment where multiple properties share the same database schema and the users are allowed to log into and work in multiple properties. Property access user groups control the properties that the logged in user can access, while the permission user groups control what rights are granted to the logged in user at each property.
Creating Permissions User Groups

Permission user groups must have names that match the names of the Roles created in Active Directory (e.g., FRONTDESK, NightAudit, Cashiering, etc.); these user group names are the same at each property in the chain and are set up using the Permission button on the User Groups configuration screen. Permissions are granted for each permission user group per property.

Create the permission user groups (having the same names as the Roles set up in LDAP Active Directory) as you normally do. Use the Permission button on the User Groups screen to select permissions for each permission user group.

Modules. This field is available on the User Group - New / Edit screens when an active LDAP System is configured for the property (Configuration > Setup > LDAP Configuration). Select the down arrow to choose the OPERA applications to which the logged in users belonging to this user group will have access. If a logged in user belongs to more than one user group, the user has access to the applications associated with all groups to which the user belongs. (This feature provides application access similar to the way selecting the application check boxes on the User screen provides application access for standard users.)

Login Screen. This field is available on the User Group - New and User Group - Edit screen when an active LDAP System is configured for the property (Configuration > Setup > LDAP Configuration). Select the down arrow to choose the default login screen for users in this user group. (This feature provides a default login screen similar to the way selecting the Login Screen on the User screen does for standard OPERA users.)

Note: If the user belongs to multiple user groups and two or more of those user groups have different login screens assigned, OPERA shows the login screen having the alphabetically first form name.
Creating Property Access User Groups

Property access user groups determine which property or clusters of properties the user can access. Property access user groups are set up using the Prop. Perm. button on the User Groups configuration screen. Property access user groups can be uniquely named per property or cluster of properties (e.g., HOTEL1, HOTEL2.... or CLUSTER1, CLUSTER2....) and identify the properties that members of that group can access.

As an example, any LDAP user who belongs to the CLUSTER1 property access user group and also belongs to the FRONTDESK permissions user group, has the permissions configured for the FRONTDESK user group at any CLUSTER1 property that he logs into. For example, assume that the FRONTDESK Role is set up in Active Directory. A FRONTDESK permissions user group is set up for the Bellaire Hotel. In addition, the CLUSTER1 property access user group contains the Bellaire Hotel (as well as other properties in the cluster). If user PATR@LDAP.MICROS.COM belongs to the CLUSTER1 and FRONTDESK user groups, upon login at the Bellaire, PATR is granted the permissions assigned to the FRONTDESK user group. If PATR later logs into another property in the CLUSTER1 user group, PATR will have the FRONTDESK permissions that are set for the new property. See LDAP Cluster Configuration for a diagram of these user group relationships.

Create your property access user groups as you normally create a new user group. From the User Groups screen, highlight the new property access user group and select the Property Access button to select the properties to which users in that group will have access. The Property Access screen appears.

You do not need to specify Modules for the access user groups. Module access is pulled from the logged in user's permissions user group. When you are done, select OK to return to the User Groups screen.
Creating Chain Aware User Groups

LDAP functionality is Chain Aware. Groups can be configured in Active Directory with the assigned chain code and users can have permissions applied to the appropriate properties in the assigned chains. The assigned user group can be assigned to two different chains.

Example:

OPERA
User Group....................CHAIN
FRONTDESK.................A
FRONTDESK.................B

Active Directory:
Group
FRONTDESK.A - If this group is assigned to a user, the User only gets access to Resorts in CHAIN A.
Respectively if the group FRONTDESK is assigned to the user, both Groups are assigned and users have access to Resorts in Chain A and B.

Making LDAP Available in ORS Environments

The User Groups screen has two additional buttons when the OPR<version _number> ORS license code is active:

CRO Acc. Select this button to go to the CRO Access screen to choose the CROs that are accessible to users belonging to the highlighted user group. Available when the OPR_<version_number> ORS license code is active and when LDAP login is configured.

Prop. Acc. Select this button to go to the Property Access screen to choose the properties that are accessible to users belonging to the highlighted user group. Available when the OPR_<version_number> ORS license code is active and when LDAP login is configured.

Next, select the Permission button on the User Groups screen. The User Group Permissions screen appears. Select the permission groups and/or permissions you want to grant to the functional user group.

Select the Group Grant button to display the Copy Permissions screen.

Permissions. A view only list of the selected permissions.

To Group. Select the down arrow to choose the user groups to grant the highlighted permissions to.

To Property. Select the down arrow to choose the properties to copy the selected user groups along with their permissions to.

(Alternatively, the Copy feature on the User Group Permissions screen can be used to assign permissions to user groups at the different properties.)

Note: LDAP users are only visible in the Employee form (Setup > User Configuration > Users) when logging in with the native OPERA username. Individual permissions for an LDAP user can only be assigned by the native OPERA supervisor. Changing the user permission groups on an LDAP user in OPERA has no impact as LDAP supersedes OPERA and LDAP resynchronizes the permission groups with Active Directory Roles again on the next login.
Active Directory-Configuration

From the Active Directory, you can:

Configure an Organizational Unit (OU)
Configure user groups within the ROLES OU
Automatically Assign S&C Owner Codes to LDAP Users
Automatically Assign Cashier IDs to LDAP Users
Add a Default Language Code to LDAP Users
Automatically Add LDAP Email Address, Street Address, Telephone Numbers, and Employee ID to LDAP Users' Profiles
Automatically Add the LDAP Title and Department to LDAP Users' Employee InformationConfigure an Organizational Unit (OU) and User Groups

On the LDAP Host, configure an Organizational Unit (OU) called OPERA. Under the OPERA OU, configure an OU called ROLES (i.e., OPERA\ROLES).

Next, configure user groups within the ROLES OU whose names match the user groups configured in OPERA (e.g., Accounting, FrontDesk, NightAudit, etc.). The Roles-User Groups match is not case sensitive.

Note: An Active Directory configuration likely has subdirectories for each hotel (HotelA, HotelB, HotelC in the screen below) where LDAP users at that hotel are configured. Notice, however, that the OPERA Active Directory structure is at the root level and not at the level of the hotels.

Attach the user groups to the users in LDAP.

Accessing OPERA with an LDAP Login

Tip: For users that are connecting to OPERA through a website link, the OPERA Login Splash screen is bypassed and the user is logged into OPERA with the correct permissions granted for that user.

Username. LDAP users can login to OPERA using a valid LDAP login format (e.g., <username>@<domain_name>. The OPERA Sign-on screen recognizes LDAP users in the Username field when one of the following characters is detected: \ (back slash), / (forward slash) , @ (at sign). Depending on the SSL configuration of the LDAP Host, there could be multiple Username formats; for example:

<username>@<domain_name>
<domain_name>\<username>
<domain_name>/<username>
LDAP users can also login using their regular OPERA login username and password. If they have been assigned to multiple domains they can select the desired domain from the Domain LOV. See the Domain description below.

Password. Passwords are case sensitive.

Schema. When the user is assigned multiple schemas, the Schema LOV can be selected for the desired schema.

Domain. This field is always visible, but is relevant for users who access OPERA using a Domain Account through Lightweight Directory Access Protocol (LDAP).

If no LDAP Domain is configured for the user, then the OPERA User default remains in this field.
When you have access to multiple domains, you can log in two different ways:
You can log in with your full username and domain (i.e., jhall16@ldap.micros.com) in the Username field. In this case, leave the default domain name of OPERA User selected and you will access the appropriate domain as entered in the Username field.
You can log in with your regular OPERA username and select the domain from the Domain LOV. Domains available are listed after the OPERA User default name.
The domain used in the Domain field to log into OPERA (either OPERA User or domain name) for this session is stored as a Cookie and appears as the default domain for next log in.

When an LDAP login is entered, it is authenticated against the LDAP Host; authentication of users against LDAP can use secure communications (SSL).

Upon successful login, OPERA presents the Property selection screen.

When users successfully log in, they have access to the OPERA applications and permissions granted to the user groups to which they belong.

See Login Screen for more information on logging in to OPERA.
Handling Inactivated LDAP Users

The OPERA LDAP Cleanup utility, scheduled to run using the OPERA Scheduler, automatically checks for inactive LDAP users and inactivates them in OPERA. All actions taken by this process are logged in the OPERA User Activity Log.

Note: OPERA cashier IDs belonging to inactivated LDAP users are not recycled for reuse by other users.
Automatically Assigning Cashier IDs to LDAP Users

It is possible to automatically assign cashier IDs to users who have an LDAP login. This allows you to sidestep the need to manually open the User screen for each of these users in order to set up a cashier ID.

Note: Automatic assignment of cashier IDs is preferable to manually assigning cashier IDs to LDAP users.

The following steps outline the process.

1. Configure an LDAP Cashier Template. See Cashier Setup for details.

2. Set up the OPERA Cashier$ user group within the ROLES OU in the LDAP directory. It is not necessary to set up a corresponding OPERA user group.

Note: Be sure the OPERA user groups assigned to the user have appropriate Cashiering permissions.

3. Assign LDAP users to the OPERA Cashier$ user group if they are to have a cashier ID automatically assigned to them.

4. The first time the user who belongs to the OPERA Cashier$ LDAP user group logs in to OPERA with an LDAP username, a cashier ID is automatically and transparently assigned to the user. The user is assigned the cashiering attributes, including Starting Amount and Max Uses, specified on the LDAP Cashier Template. The LDAP username is used for the Name on the LDAP Cashier Template.
Automatically Assigning S&C Owner Codes to LDAP Users

The S&C Owner code can be manually assigned to an OPERA user by entering the code in the Owner field on the Edit User screen. The Owner code can be automatically assigned and populated to the Edit User screen for LDAP users.

To do so, define the owner code in the user's Active Directory account properties using the Telephones tab Notes area.

The code must start in the first position on the first line of the Notes area and it must use the format:

S&C_Owner=<owner_code>

where <owner_code> is a unique code (typically the sales manager's initials) for that owner. For example: S&C_Owner=JOHND.

Uniqueness of the code is checked at the time the user next logs in to OPERA as an LDAP user and before the code is entered into the user's OPERA record. If the code is not unique, the user is notified by a broadcast message: Owner code already exists. Please contact your Administrator to adjust the owner code. and the Owner field on the Edit User screen remains blank. If the user already has an owner code assigned, the owner code is superseded by the code from LDAP.
Adding a Default Language Code to LDAP Users

For OPERA users who have an LDAP login, it is possible to automatically apply the user's language code, as set on the Edit Users screen Language field in OPERA, to be the user's default language on the OPERA sign-on screen.  This allows the user to sidestep the need to manually set the language at login if the language differs from the language set in the General > Base Language application setting.

In LDAP, configure a new OU (organizational unit) under OPERA called Languages.

Next, configure user groups within the Languages OU where the group name matches the language Description set up for the language in OPERA (Configuration > Profile > Geographical Data > Languages).

Finally, make LDAP users members of the Languages user groups.

Note: Configuring the Languages OU in LDAP is not mandatory and if it does not exist, or if one of the language groups configured under the Languages OU does not match the OPERA user's language code, the LDAP user's login language defaults to the language set by the property's General > Base Language application setting.
Automatically Adding LDAP Email Address, Street Address, Telephone Numbers, and Employee ID to LDAP Users' Profiles

Note: OPERA does not validate email, phone and address information received from LDAP. This feature assumes that the appropriate address types already exist in the OPERA property.

The following LDAP address and telephone information, if available in LDAP, is automatically copied to LDAP users' OPERA profiles the first time they log in to OPERA. Thereafter, the information is updated in OPERA, if necessary, each time the LDAP user logs in to OPERA.
From the LDAP General Tab

Telephone. This telephone number is copied to the LDAP user's OPERA profile BUSINESS phone number (Role=PHONE/Type = BUSINESS).

Email. This email address is copied to the LDAP user's OPERA profile EMAIL address (Role= EMAIL/Type = EMAIL).
From the LDAP Telephones Tab

Home. This telephone number is copied to the LDAP user's OPERA profile HOME phone number (Role=PHONE/Type = HOME).

Mobile. This telephone number is copied to the LDAP user's OPERA profile MOBILE phone number (Role=PHONE/Type = MOBILE).

Fax. This telephone number is copied to the LDAP user's OPERA profile FAX phone number (Role=PHONE/Type = FAX).

Notes. This area can be used to define the S&C owner code and the Employee ID.

Employee ID. Adding and changing an Employee ID in Active Directory provides additional security and limits accessibility to changing the Employee ID by anyone with the Supervisor permission. When the Employee ID is changed in the Active Directory, the user with this ID logs into OPERA and the number is synchronized and placed in the appropriate OPERA tables. To define the Employee ID for the user, enter up to 20 characters as a maximum for the employee number:

Enter the Employee ID: EMPLOYEE_NO=NUMBER. For example, enter: EMPLOYEE_NO=1234
To remove an Employee ID, the following is done in Active Directory:
To remove a partial number, set the EMPLOYEE_NO=xxxx with a space between the numbers. For example, enter: EMPLOYEE_NO= 12 34. With the space in this setting, this set the employee number to 12. 34 is not considered. Or, to remove the entire EMPLOYEE_NO, enter a carriage return after EMPLOYEE_NO=.From the LDAP Address Tab

Street. This address information is copied to the LDAP user's OPERA profile BUSINESS address, Address1.

P.O. Box. This address information is copied to the LDAP user's OPERA profile BUSINESS address, Address2.

City. This address information is copied to the LDAP user's OPERA profile BUSINESS address, City.

State/Province. This address information is copied to the LDAP user's OPERA profile BUSINESS address, State/Province.

ZIP/Postal Code. This address information is copied to the LDAP user's OPERA profile BUSINESS address, ZIP/Postal Code.

Country/Region. This address information is copied to the LDAP user's OPERA profile BUSINESS address, Country.
Automatically Adding the LDAP Title and Department to LDAP Users' Employee Information

For users who access OPERA via LDAP integration, the Title and Department fields on the user's LDAP Properties Organization tab can be automatically copied to the OPERA Edit User screen Job Title and Department information when the user logs in. Thereafter, the information is updated in OPERA, if necessary, each time the LDAP user logs in to OPERA.

To use this feature, exactly matching (including upper and lower case) Department descriptions and Job Title descriptions must already be configured in OPERA prior to the LDAP user logging into OPERA. (Job Titles and Departments are configured in OPERA at  Configuration > Setup > User Configuration > Departments and Configuration > Setup > User Configuration > Job Titles.)

For example, assume John Doe has the Title Catering Manager in LDAP.

And the Catering Manager Job title is configured in OPERA.

When John Doe logs into OPERA, his LDAP Title is automatically copied to his OPERA Job Title.
