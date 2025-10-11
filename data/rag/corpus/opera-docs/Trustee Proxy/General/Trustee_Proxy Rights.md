# Trustee Proxy Rights

**Topic**: Trustee Proxy
**Category**: General
**Source**: Trustee Proxy\General\Trustee_Proxy Rights.md
**Generated**: 2025-10-09T10:55:28.325Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Trustee Proxy

---

## Documentation Content

# Trustee/Proxy Rights

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/sc_users_trustee_rights_01a.htm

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
Trustee/Proxy Rights

Trustee/Proxy Rights provide one user who does not have permissions to access or add/modify/delete certain functionality in OPERA to be able to assume permissions owned by a second user in order to access and add/modify/delete that second user's data. A typical example when Trustee/Proxy Rights are needed is when a Sales Manager wants to assign certain of his/her permissions to a Sales Coordinator to access or add/modify/delete the Sales Manager's account information.

The Trustee feature is available when the General>Check Trustee Permission application function is set to Y. When active, this application function provides security for the Sales Manager's records while allowing support of these records to another user at the same time. When the Trustee application function is active:

The logged in user’s own permissions control their access to records for which they are an Owner.
If the logged in user has been assigned Trustee/Proxy permissions, they can access records (of another Owner) for which they are not an Owner.
When the General>Check Trustee Permission application function is set to N, the logged in user’s own permissions control their access to all records (regardless of who is the Owner of the record).

Note: Any record in the system with an assigned Owner code of ALL will not fall under the trusteeship rules regardless of whether the General>Check Trustee Permission application function is active. This means that any other user with permissions to edit can access and change these records at any time even if they are not a Trustee/Proxy of the user with the Owner code ALL.
Setting or Editing Trustee/Proxy Permissions

Users who will be assigning or editing Trustee/Proxy Permissions must be granted the permission Setup Config>Assign Trustee Permissions. To set or edit Trustee/Proxy Permissions, select Set Up>User Configuration>Users. On the Users screen, highlight the user for whom you want to set Trustee permissions and select the Edit button. From the Edit Users screen, select the Trustee button. (The Trustee button is only enabled if the selected User has an Owner code populated.)

The Trustee/Proxy Permissions screen appears. On this screen, the user you are editing is passed to the Proxy User field (i.e. Timothy Underhill). This User will be assigned permissions of the highlighted Owner in the For Owner grid.

Select the Add button to populate available owners in the For Owner grid. Highlight the Owners for whom this Proxy User should be a Trustee / Proxy and be granted permissions (in this example: DD). The Permissions assigned to the selected Owner display in the Permission grid.
Select the permissions in the Active column belonging to the Owner in the Permission grid that you want granted to the Proxy User.
Select Save when you are through. The Proxy User will now be granted the selected Permissions of the Owner.
For example:

User SUZIEQ has all permissions except BLOCK DELETE.
User JOEYD has all permissions except those from the EVENT group.
User JOEYD needs to have access to User/Owner SUZIEQ's business blocks. For JOEYD to be the Trustee/Proxy of SUSIEQ's permissions, perform the following:
Edit the User JOEYD from the Users screen.
Select the Trustee button.
Select the Add button and search for the User SUZIEQ by Owner Code or Full Name.
Select SUZIEQ and the OK button.
All permissions granted to SUZIEQ are automatically Active as Trustee permissions for JOEYD. The BLOCK DELETE permission is not available because SUZIEQ does not have that permission granted. The Permissions from the EVENT group are not granted because JOEYD does not have those permissions granted to his User. At this point, the available Trustee permissions can be set to Active or Not Active, depending on the access which should be granted to JOEYD.
Note: Two additional parameters affect Trustee rights. If the Profiles>Ignore Accounts Trustee Permission application parameter is set to Y (the default is N), Trustee permissions will not be checked for account-related activities. Similarly, if the Profiles>Ignore Contacts Trustee Permission application parameter is set to Y (the default is N), Trustee permissions will not be checked for contact-related activities.
Proxy Search Criteria

Enter search criteria to display the names of the proxy who is receiving rights.

Proxy User. Selecting this LOV opens the Trustee/Proxy Permissions screen. Select the name of the new proxy user (owner) who is being granted permissions to access another Owner’s records. The owner you select will be displayed in the Proxy User field.

Property. If multi-property is installed, choose the property for which the proxy is receiving permissions.
Permission Search Criteria

Property. If multi-property is installed, choose the property for which the permission applies.

Permission Group. Select the name of the Permission Group you want to display. Leave blank to display applicable Trustee permissions from all groups.

Permission. Enter the name of the permission you want to display. Leave blank to display all applicable Trustee permissions.
Fields

For Owner Grid - This grid shows the User Name of the Sales Manager to whom the Proxy user is being granted Trustee Permissions.

For Owner. The User Name of the Sales Manager to whom the Proxy User is being granted Trustee Permissions.

Property. If multi-property is installed, the User's default property.

Permission Grid - This grid shows the permissions belonging to the User who is highlighted in the For Owner grid.

Permission. The name of the permission.

Description. Description of the permission.

Property. The property where the permission is active.

Active. An X in this column indicates that the permission is granted to the proxy at the named property.

See Also

User Group Permissions
