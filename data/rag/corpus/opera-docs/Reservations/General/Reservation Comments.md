# Reservation Comments

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Comments.md
**Generated**: 2025-10-09T10:55:25.729Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Comments

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_comments.htm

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
Reservation Comments

To access the Reservation Comments screen, select the down arrow on the Comments field of the Reservation screen. In PMS, the Comments screen is also available by selecting Cashiering > Billing > Options > Comments. The Reservation Comments screen allows you to attach comments and explanatory information to the reservation. Reservation comments will be recorded in the User Activity Log (accessed from Reservation Options > Changes), and this log will reflect all activities applied to the reservation comments, i.e. NEW, EDIT, DELETE. When a comment is updated, the details in the log will show the old comment and then the new comment.

Lamps appear on the Reservation screen, the Reservation Search screen, and the In House Guest Search screen when there are reservation comments (See Indicator Lamps for complete screen list and details).

The functionality for creating, modifying, or deleting comments is available for both PMS and ORS users with the appropriate permissions: Reservations > Reservation Comment New/Edit/Delete.

Note: The RESERVATION EDIT permission controls user access to all editable fields on the Reservation screen, including the Comments field. When RESERVATION EDIT permission is not granted, the user cannot edit any Reservation screen details, including the Comments. The Comments field drop down arrow is disabled.

The RESERVATION COMMENTS VIEW permission setting has no effect on whether or not the Comments field on the Reservation screen is accessible. The RESERVATION COMMENTS VIEW permission does, however, control the availability of the Comments lamp on several screens, including the Reservation screen (e.g., the Dashboard, the Room Assignment screen, the Room Plan screen, the Waitlist screen and others). If the RESERVATION COMMENTS VIEW permission is granted, the user has access to the Reservation Comments screen from any of these screens where the lamp appears.

Because reservation comments are features on the Reservation screen and are therefore under the control of the RESERVATION EDIT permission, comments on the Reservation Comments screen can be edited only if the RESERVATION EDIT permission is granted to the user. Otherwise, the New, Edit, and Delete buttons on the Reservation Comments screen, when accessed via the Comments lamp, are inaccessible.

If a reservation is part of a group and a comment is added, modified, or deleted to one of the reservations, then a prompt is displayed asking if the comment needs to be added, changed, or deleted for the rest of the group reservations.
Comment Types

The types of reservation comments available at the property are determined by the RESERVATIONS > COMMENT TYPES application setting. Available types are:

Reservation. This type of comment is displayed in the Reservation screen Comments field. (See discussion of Comment Hierarchy, below, for details of when each comment type is displayed in the Comments field on the reservation.) A Comments lamp on the Reservation screen also alerts you to the comment. If the RESERVATION > COPY PROFILE NOTES TO RESERVATION application parameter is set to Y, profile notes of type Reservation Notes will also be included as Reservation comments. See Reservation Comments Added as Profile Notes, below.

In-House. This type of comment is displayed in the Reservation screen Comments field once the guest has checked in. (See discussion of Comment Hierarchy, below, for details of when each comment type is displayed in the Comments field on the reservation.) A Comments lamp on the Reservation screen also alerts you to the comment.

Cashier. Cashier comments are comments that would be of interest to the staff member when working with the guest's Billing screen, for example when posting transactions or when the guest checks out. (See discussion of Comment Hierarchy, below, for details of when each comment type is displayed in the Comments field on the reservation.) This type of comment is displayed as blue text in the lower part of the guest Billing screen.  

General. A comment created with the General comment type is visible in all areas (Reservation, In- House, and Cashiering) without creating separate Reservation, In House and Cashiering comments. (See discussion of Comment Hierarchy, below, for details of when each comment type is displayed in the Comments field on the reservation.)

Note: The General comment type is available from within ORS when OPERA PMS and ORS share the same database.

All comment types are active by default.

Note: If a reservation comment of any of these types exists on a Reserved, Due In, or In House reservation, and you un-select that comment type from the RESERVATIONS > SETTINGS > COMMENT TYPES application settings, a prompt will notify you that there are existing comments of that type. Once you switch the comment type off, you cannot create additional comments of that type.

When multiple reservation comments are attached to the reservation, the Comments field on the reservation has a yellow background.
Comment Hierarchy

The comment that displays in the Comments field is determined by the following hierarchy:

Reservation screen for a Reserved or Due In reservation:
Newest Reservation comment, if any.
Newest General Comment, if any.
Newest In House comment, if any.
Newest Cashier comment, if any.
Reservation screen for an In House or Checked Out reservation:
Newest In House comment, if any.
Newest General comment, if any.
Newest Cashier comment, if any.
Newest Reservation comment, if any.
On the Billing screen, comments are displayed in blue text in the lower part of the screen according to the following hierarchy:
Newest Cashier comment, if any.
Newest General comment, if any.
Newest In House comment, if any.
Newest Reservation comment, if any.
Note: If GENERAL is selected in the RESERVATIONS > COMMENT TYPES application setting, the General comments display first.

All comments can be displayed by selecting the Comments field down arrow on the Reservation screen, or by selecting the blue comment text on the Billing screen, or by selecting the Comments lamp on the Reservation screen, Reservation Search screen,  In House Guest Search screen, and other screens to open the Reservation Comments screen.

Note: When a reservation has a status of Cancelled, the Comments for that reservation will be view only. The New, Edit, and Delete buttons will become inactive and can't be selected.
Reservation Comments Screen

The Reservation Comments screen lists any comments that have already been created in the grid.

Comments of each comment type, as available for the specific reservation,  are grouped together. Within each type grouping, comments are listed in newest to oldest sequence.  Comment types are ordered based on the reservation status:

Reservation Status

Order of Comment Types

Reserved or Due In

Reservation, General, In House, Cashier

Checked In or Due Out

In House, General, Cashier, Reservation

Checked Out

Cashier, General, In House, Reservation

When you highlight an entry, the complete text of the comment displays in the text area below the grid. The user who created and last updated the comment is shown in the lower part of the screen, along with the date and time the comment was created and last edited.

The following fields are shown in the grid.

Comment Type. The comment types available at your property are determined by the RESERVATIONS > COMMENT TYPES application settings. This field does not appear if this application setting contains only one choice.

Note: If the OPR<version number> ORS application parameter RESERVATIONS > SHOW ALL COMMENT TYPES is set to Y, all comment types will be available and this field will be displayed, regardless of the RESERVATIONS > COMMENT TYPES application settings. In this case, if a single Comment Types setting is specified, it will serve as the default when creating a new comment.

The following comment types may appear in this field:

Reservation. This type of comment is displayed in the Reservation screen Comments field. A Comments lamp on the Reservation screen also alerts you to the comment. If the RESERVATION > COPY PROFILE NOTES TO RESERVATION application parameter is set to Y, profile notes of type Reservation Notes will also be included as Reservation comments. See Reservation Comments Added as Profile Notes, below.
In-House. This type of comment is displayed in the Reservation screen Comments field once the guest has checked in. A Comments lamp on the Reservation screen also alerts you to the comment.
Cashier. Cashier comments are comments that would be of interest to the staff member when working with the guest's Billing screen, for example when posting transactions or when the guest checks out. This type of comment is displayed as blue text in the lower part of the guest Billing screen. 
General. General comments are visible in all areas (Reservation, In-House, and Cashiering) without creating separate Reservation, In House and Cashiering comments.
Comment. The text of the comment. If the comment is lengthy, it might not all display in this field. Highlight the entry to display the complete text in the text area below the grid.
Int. A mark in this column indicates that this comment is flagged as "internal". Internal comments do not appear on stationery (e.g., Confirmation Letters) or on reports (unless the report explicitly allows display of Internal Notes).
Creating and Editing Reservation Comments

To create a new reservation comment, select the New button. To edit an existing comment, highlight the comment in the grid and select the Edit button. (Or, you can double click on the entry you want to edit.) The Reservation Comments - Add or Reservation Comments - Edit screen appears.

To add or edit a comment provide the following information and select the OK button:

Date. If you are editing a comment, the Date field shows the date and time the comment was added to the reservation or last changed. For new comments, the current date and time are shown. You cannot edit this field.

Comment Type. Select the down arrow to display the Comment Types list of values. Choose the comment type that is appropriate for your comment. This field does not appear if RESERVATIONS > COMMENT TYPES application settings contains only one choice.

Note: If the OPR<version number> ORS application parameter RESERVATIONS > SHOW ALL COMMENT TYPES is set to Y, all comment types will be available and this field will be displayed, regardless of the RESERVATIONS > COMMENT TYPES application settings. In this case, if a single Comment Types setting is specified, it will serve as the default when creating a new comment.

Reservation. This type of comment is displayed in the Reservation screen Comments field up until the guest checks in. A Comments lamp on the Reservation screen also alerts you to the comment.
Note: Reservation notes added to a business block (see Block Notes for details) are carried over to reservations made for that block, provided the reservation is made after the note is added to the block.
In- House. This type of comment is displayed in the Reservation screen Comments field. A Comments lamp on the Reservation screen also alerts you to the comment.
Cashier. Cashier comments are comments that would be of interest to the staff member when working with the guest's Billing screen, for example when posting transactions or when the guest checks out. This type of comment is displayed as blue text in the lower part of the guest Billing screen.  
All - The comment will be duplicated as a comment belonging to two or more of the following comment types, depending on which of these comment types are configured for the property: Reservation, In House, and Cashier. (All does not include the General comment type.) In other words, if Cashier comments and Reservation comments are configured for the property, selecting All will create a Cashier comment and a Reservation comment that are identical. If only one of the Reservation, In House and Cashier comment types is configured for the property, All will not be available for selection here.
General. General comments are visible in all areas (Reservation, In-House, and Cashiering) without creating separate Reservation, In House and Cashiering comments. If there is “GENERAL” in COMMENT TYPES parameter, the displayed comments will apply the highest priority to comments under GENERAL type and those are going to be shown. If there are no GENERAL comments or this value isn’t the list from COMMENT TYPES parameter, the shown comments depends on the type (in this case CASHIER).
Comment Text Box. With a maximum character length of 4000 characters, manually enter or copy and paste (e.g., from an email or document) the comment into the text entry area. This area cannot be left blank.

Int. Select this check box if the comment is to be "internal". Internal comments do not appear on stationery (e.g., Confirmation Letters) or on reports (unless the report explicitly allows display of Internal Notes).
Reservation Comments Added as Profile Notes

Reservation comments added to a profile (as Reservation Notes) will be passed to reservations for that profile if the Reservation > Copy Profile Notes To Reservation application parameter is set to Y. See Profile Notes for details. If the Reservation Notes are flagged as Internal profile notes, they will also be flagged as Internal when copied to the reservation as Reservation Comments.

If travel agent, company, source, group or contact profiles are attached to the reservation, and these profiles have their own Reservation Notes, the system will prompt the reservation agent with the following message, Reservation comments exist for this <Company/Travel Agent/Source/Group>profile. Do you wish to copy them to the reservation? Select Yes to copy them to the reservation. Select No to not copy them to the reservation.

See Also

Reservation Screen
Profile Notes
Indicator Lamps
